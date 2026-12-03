/** Generates /og.png (1200×630) at build time from profile.ts. */
import type { APIRoute } from "astro";
import { readFile } from "node:fs/promises";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { hero, site, contact } from "../data/profile";

// Resolved from the project root (import.meta.url points into dist/ during the build).
const font = (p: string) => readFile(new URL(`node_modules/${p}`, `file://${process.cwd()}/`));

export const GET: APIRoute = async () => {
  const [inter, interBold, mono] = await Promise.all([
    font("@fontsource/inter/files/inter-latin-400-normal.woff"),
    font("@fontsource/inter/files/inter-latin-700-normal.woff"),
    font("@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff"),
  ]);

  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: 1200,
          height: 630,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0b0f0d",
          color: "#e6ebe8",
          fontFamily: "Inter",
        },
        children: [
          {
            type: "div",
            props: {
              style: { display: "flex", fontFamily: "JetBrains Mono", fontSize: 28, color: "#4ade80" },
              children: `$ whoami`,
            },
          },
          {
            type: "div",
            props: {
              style: { display: "flex", flexDirection: "column" },
              children: [
                { type: "div", props: { style: { fontSize: 84, fontWeight: 700, letterSpacing: -2 }, children: hero.name } },
                {
                  type: "div",
                  props: {
                    style: { marginTop: 16, fontSize: 32, color: "#9aaaa2", display: "flex", flexWrap: "wrap" },
                    children: `${hero.title} · ${hero.titleTags.join(" • ")}`,
                  },
                },
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "JetBrains Mono",
                fontSize: 26,
                color: "#9aaaa2",
              },
              children: [
                { type: "div", props: { style: { display: "flex" }, children: site.url.replace("https://", "") } },
                { type: "div", props: { style: { display: "flex" }, children: contact.github.replace("https://", "") } },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Inter", data: inter, weight: 400, style: "normal" },
        { name: "Inter", data: interBold, weight: 700, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );

  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "content-type": "image/png" } });
};
