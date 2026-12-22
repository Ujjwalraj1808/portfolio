# ujjwalraj.in

Personal portfolio of Ujjwal Raj — DevOps & Cloud Engineer. Astro (static) + Tailwind CSS, hosted on Cloudflare Pages, with an "Ask about Ujjwal" assistant running in a Cloudflare Pages Function.

All content lives in **`src/data/profile.ts`**. To update the site, edit that file only.

Each project has a short card on the home page and a full case-study page at `/projects/<slug>`. Unknown addresses get `404.html` with a 404 status. To add a screenshot or architecture diagram, put the image in `public/media/` and fill that project's `media` slot in `profile.ts`; empty slots are left out of the build (`npm run dev` shows where they go).

## Folder structure

```
src/data/profile.ts         ← ALL content (hero, skills, projects, education, contact …)
src/pages/index.astro       the single page; og.png.ts generates the Open Graph image at build
src/layouts/Base.astro      <head>: title, meta, Open Graph, JSON-LD Person, theme bootstrap
src/components/             one component per section (Hero, Terminal, Projects, GitHub, ChatWidget …)
src/lib/github.ts           build-time fetch of public repos (section hides itself on failure)
src/lib/chat-prompt.ts      assistant system prompt, generated from profile.ts
src/styles/global.css       Tailwind v4 theme tokens (light/dark), fonts, shared classes
functions/api/chat.ts       Cloudflare Pages Function: Gemini call, rate limit, input cap
public/                     favicon, robots.txt, fonts/ (resume.pdf is optional, git-ignored)
scripts/check-resume.mjs    build fails if hero.resumeUrl is a missing local file (no dead link); https:// URLs are accepted
scripts/check-links.mjs     verifies every href/src in dist; rejects "#" and missing anchors/files
scripts/github.test.mjs     unit test for the repo selection logic
.github/workflows/          ci.yml · deploy.yml · rebuild.yml (0 WorkflowTrim findings, see below)
Dockerfile · nginx.conf     multi-stage image: node build → nginx serve
lighthouserc.json           Lighthouse CI gates (performance and accessibility ≥ 90)
```

## Run locally

Requires Node 22.

```bash
npm ci
npm run dev                            # http://localhost:4321
# The resume button uses hero.resumeUrl (Google Drive). If you switch it to a local
# path such as /resume.pdf, put the file in public/ or the build refuses to run.
```

Other scripts:

| Script | What it does |
|---|---|
| `npm run build` | validates `hero.resumeUrl` (https URL, or the local file exists), then `astro build` → `dist/` |
| `npm run lint` | `astro check` + ESLint + `tsc` for the Pages Function |
| `npm test` | unit tests (`node --test`) |
| `npm run check:links` | link check on `dist/` (internal links and anchors; external links are listed, not fetched) |
| `npm run lhci` | Lighthouse CI on `dist/` (needs Chrome; set `CHROME_PATH` if it is not found) |

To run the assistant locally: `npx wrangler pages dev dist --kv=RATE_LIMIT --binding GEMINI_API_KEY=<key>` after a build. Without `GEMINI_API_KEY` the widget stays hidden.

`GITHUB_TOKEN` (optional) raises the GitHub API rate limit for the repositories section. Unauthenticated builds get 60 requests/hour, which is enough for local use.

## Run with Docker

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio      # http://localhost:8080
```

The image serves the static site with nginx. There is no Pages Function in the container, so `/api/chat` answers `{"configured":false}` and the chat widget stays hidden. Pass `--build-arg GITHUB_TOKEN=...` to `docker build` if the GitHub section is rate-limited.

## CI/CD pipeline

```mermaid
flowchart LR
    PR[Pull request] --> CI[ci.yml<br/>lint · test · build · link check · Lighthouse ≥ 90]
    CI -->|reports, 7 days| ART[(Lighthouse artifact)]
    PUSH[Push to main] --> DEP[deploy.yml<br/>build · wrangler pages deploy]
    CRON[Daily 02:17 UTC] --> RB[rebuild.yml<br/>same as deploy; refreshes GitHub data]
    DEP --> CF[Cloudflare Pages<br/>ujjwalraj.in]
    RB --> CF
    CF --> FN[/api/chat Pages Function<br/>Gemini · KV rate limit/]
```

- **ci.yml** — on `pull_request`: `npm ci` (npm cache) → lint → unit tests → build → link check → Lighthouse CI (fails if performance or accessibility < 90) → uploads the reports for 7 days.
- **deploy.yml** — on push to `main`: build → `wrangler pages deploy dist`. Deploys queue behind each other and are never cancelled (`cancel-in-progress: false`).
- **rebuild.yml** — daily cron (and manual): same as deploy, so the GitHub repositories section stays fresh. Shares the deploy concurrency group, so a rebuild never overlaps a deploy.

### How the workflows satisfy WorkflowTrim S1–S8

Checked with the detector in [workflowtrim](https://github.com/Ujjwalraj1808/workflowtrim) (`workflowtrim/rules.py`), 0 findings on all three files.

| Smell | Rule | ci.yml | deploy.yml | rebuild.yml |
|---|---|---|---|---|
| S1 Missing job timeout | every job has `timeout-minutes` | `timeout-minutes: 15` | `timeout-minutes: 15` | `timeout-minutes: 15` |
| S2 No PR run cancellation | workflows with a `pull_request` trigger must cancel superseded runs | `concurrency: ci-${{ github.ref }}`, `cancel-in-progress: true` | n/a — S2 only checks workflows with a `pull_request` trigger; a push-only deploy is never reported, so `cancel-in-progress: false` is accepted | n/a (schedule only) |
| S3 Missing dependency cache | setup action has a `cache:` input | `setup-node` with `cache: npm` | same | same |
| S4 No path filtering | `push`/`pull_request` have `paths` or `paths-ignore` | `paths-ignore: docs/**, **.md` | `paths-ignore: docs/**, **.md` | n/a (no push/pull_request) |
| S5 Unguarded scheduled run on forks | a job in a scheduled workflow has `if: github.repository == …` | n/a | n/a | `if: github.repository == 'Ujjwalraj1808/portfolio'` |
| S6 Duplicate triggers | `push` has a `branches` filter when `pull_request` is also present | only `pull_request` | `push: branches: [main]`, no `pull_request` | n/a |
| S7 Unnecessary full clone | no `fetch-depth: 0` | default shallow checkout | same | same |
| S8 Over-long artifact retention | `upload-artifact` has `retention-days` ≤ 30 | `retention-days: 7` | no artifacts | no artifacts |

Note on S4: GitHub leaves a *required* status check "Pending" when `paths-ignore` skips the workflow, which blocks docs-only pull requests. `CI` is therefore not configured as a required check. If you make it required, drop `paths-ignore` from `ci.yml` (one S4 finding) or add a second, path-matched workflow that reports the same check name.

## Cloudflare Pages setup

### Required secrets

| Where | Name | Purpose |
|---|---|---|
| GitHub → Settings → Secrets and variables → Actions | `CLOUDFLARE_API_TOKEN` | token with the **Cloudflare Pages: Edit** permission (My Profile → API Tokens → Create Token → "Edit Cloudflare Workers" template works too) |
| GitHub (same) | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → Workers & Pages → Account details |
| Cloudflare → Workers & Pages → portfolio → Settings → Variables and Secrets | `GEMINI_API_KEY` | Gemini API key (encrypt it). The model used is `gemini-3.8-flash` (`functions/api/chat.ts`) |

`GITHUB_TOKEN` in the workflows is the automatic token GitHub provides; nothing to create.

### One-time steps

1. **Create the Pages project** (direct upload, not Git-connected, because GitHub Actions does the deploys):
   ```bash
   npx wrangler login
   npx wrangler pages project create portfolio --production-branch main
   ```
   If you choose another name, change `--project-name=portfolio` in `deploy.yml` and `rebuild.yml`.
2. **Create the rate-limit KV namespace** and bind it:
   ```bash
   npx wrangler kv namespace create RATE_LIMIT
   ```
   Then Workers & Pages → portfolio → Settings → Bindings → Add → KV namespace: variable name `RATE_LIMIT`, select the namespace. Add the `GEMINI_API_KEY` secret under Variables and Secrets. Redeploy (push to `main` or run **Deploy** manually) for the bindings to take effect. The widget appears only when both are present.
   KV on the free plan allows 1,000 writes/day; each chat message is one write, so the assistant answers at most ~1,000 messages/day in total (also a cap on Gemini usage).
3. **Add the GitHub secrets** listed above, then push to `main`. The Deploy workflow publishes to `https://portfolio.pages.dev`.

### Connect ujjwalraj.in (apex primary, www redirects to it)

Current state (checked on 2026-10-18 via DNS): the domain's nameservers are GoDaddy's (`ns63.domaincontrol.com`, `ns64.domaincontrol.com`); `ujjwalraj.in` has an A record `216.198.79.1` (Vercel) and `www.ujjwalraj.in` is a CNAME to `8a30873bdad7a311.vercel-dns-017.com` (Vercel/v0). These are the records to remove.

Cloudflare Pages only serves an **apex** domain when the zone's nameservers are on Cloudflare, so:

1. **Add the zone to Cloudflare**: dashboard → Add a domain → `ujjwalraj.in` → Free plan. Cloudflare scans the existing records; **delete the two Vercel records** it imports (`A ujjwalraj.in → 216.198.79.1` and `CNAME www → …vercel-dns-017.com`). Keep any mail (MX/TXT) records if you have them.
2. **Change the nameservers at GoDaddy**: My Products → ujjwalraj.in → DNS → Nameservers → Change → enter the two nameservers Cloudflare shows (they look like `xxx.ns.cloudflare.com`). Propagation takes minutes to a few hours; Cloudflare emails you when the zone is active.
3. **Attach the domain to Pages**: Workers & Pages → portfolio → Custom domains → Set up a domain → `ujjwalraj.in` → Continue. Cloudflare creates the CNAME to `portfolio.pages.dev` for you and issues the certificate. Do the same for `www.ujjwalraj.in` so it also resolves and has a certificate.
4. **Redirect www to the apex**: Rules → Redirect Rules → Create rule:
   - When incoming requests match: Hostname equals `www.ujjwalraj.in`
   - Then: Dynamic redirect, expression `concat("https://ujjwalraj.in", http.request.uri.path)`, status 301, preserve query string on.
5. **Clean up the old hosting**: in Vercel/v0, remove `ujjwalraj.in` from the old project (or delete the project) so nothing else claims the domain.
6. Check: `curl -I https://www.ujjwalraj.in` → `301` with `location: https://ujjwalraj.in/`; `curl -I https://ujjwalraj.in` → `200`.

## Quality

- Lighthouse (desktop, 3 runs on the built site): performance 100, accessibility 100, best practices 96, SEO 100. CI fails below 90 on performance or accessibility.
- SEO: title, meta description, canonical, Open Graph + Twitter cards (image generated at build), `sitemap-index.xml`, `robots.txt`, JSON-LD `Person`.
- Accessibility: semantic landmarks, skip link, keyboard-navigable chat and menu, WCAG AA contrast tokens in both themes, `prefers-reduced-motion` respected (the hero terminal shows static text).
- No link ever points to `#`; empty URL fields hide their buttons; the "AI Chatbot" project card and the GitHub section render only when they have data.
