/**
 * POST /api/chat  { "message": string }  →  { "reply": string }
 * GET  /api/chat                          →  { "configured": boolean } (key + KV binding present).
 *
 * Runs as a Cloudflare Pages Function. Needs, in the Pages project settings:
 *   - secret  GEMINI_API_KEY
 *   - KV binding RATE_LIMIT (per-IP counter, 10 requests / minute)
 * The system prompt is generated from src/data/profile.ts at deploy time.
 */
import { buildSystemPrompt } from "../../src/lib/chat-prompt";

interface Env {
  GEMINI_API_KEY?: string;
  RATE_LIMIT?: KVNamespace;
}

// Tried in order; the next one is used when a model answers 429 (quota) or 5xx (overloaded).
// Free-tier quota is per model per day: Flash-Lite allows 500 requests, Flash only 20
// (AI Studio rate-limit page, 2026-12-08), so the Lite models go first.
const MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.8-flash"];
const MAX_INPUT_CHARS = 500;
const LIMIT_PER_MINUTE = 10;
const SYSTEM_PROMPT = buildSystemPrompt();

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });

function configured(env: Env): env is Required<Env> {
  return Boolean(env.GEMINI_API_KEY) && Boolean(env.RATE_LIMIT);
}

export const onRequestGet: PagesFunction<Env> = async ({ env }) => json({ configured: configured(env) });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!configured(env)) return json({ error: "assistant not configured" }, 503);

  let message: unknown;
  try {
    ({ message } = (await request.json()) as { message?: unknown });
  } catch {
    return json({ error: "invalid JSON" }, 400);
  }
  if (typeof message !== "string" || message.trim() === "") return json({ error: "message required" }, 400);
  if (message.length > MAX_INPUT_CHARS) return json({ error: `message longer than ${MAX_INPUT_CHARS} characters` }, 413);

  // Per-IP counter in a one-minute bucket. KV allows one write per key per second;
  // a second write inside that second throws, which also counts as too many requests.
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const key = `rl:${ip}:${Math.floor(Date.now() / 60_000)}`;
  const count = Number((await env.RATE_LIMIT.get(key)) ?? 0);
  if (count >= LIMIT_PER_MINUTE) return json({ error: "rate limit: 10 messages per minute" }, 429, { "retry-after": "60" });
  try {
    await env.RATE_LIMIT.put(key, String(count + 1), { expirationTtl: 120 });
  } catch {
    return json({ error: "rate limit: too many requests at once" }, 429, { "retry-after": "1" });
  }

  const body = JSON.stringify({
    system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents: [{ role: "user", parts: [{ text: message }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 400 },
  });
  for (const model of MODELS) {
    let res: Response;
    try {
      res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body,
      });
    } catch (err) {
      console.error(`${model} request failed: ${(err as Error).message}`);
      continue;
    }
    if (!res.ok) {
      console.error(`${model} ${res.status}: ${(await res.text()).slice(0, 500)}`);
      if (res.status === 429 || res.status >= 500) continue;
      break; // 400/401/403/404: the next model would fail the same way (bad key or request)
    }
    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
    if (reply) return json({ reply });
    console.error(`${model} returned no answer`);
  }
  // 503, not 502: Cloudflare replaces a 502 body with its own plain-text page, which the widget cannot read.
  return json({ error: "The assistant is busy right now. Please try again in a minute." }, 503, { "retry-after": "60" });
};
