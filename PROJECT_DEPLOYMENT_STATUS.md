# PROJECT_DEPLOYMENT_STATUS

Permanent progress record for the ujjwalraj.in deployment. Statuses: DONE, PENDING, FAILED, BLOCKED, AWAITING APPROVAL.
Last updated: 2026-12-03. No secret values are recorded here.

Reference: `ujjwalraj-portfolio-setup-guide.pdf` (13 pages, all read; text extracted with pypdf).

## Status table

| Phase | Item | Status | Evidence |
|---|---|---|---|
| 0 | Node / npm / git installed | DONE | node v24.21.0 (guide says 22 LTS; package.json `engines >=22` is satisfied), npm 11.19.0, git 2.43.0 |
| 1 | `npm ci` | DONE | 844 packages added, exit 0. Vite `^7.3.1` override untouched |
| 1 | Local dev server | DONE | `npm run dev` -> http://localhost:4321 returned HTTP 200 |
| 1 | Resume uses Google Drive URL | DONE | `hero.resumeUrl` = Drive link; built HTML renders it with `target="_blank" rel="noopener noreferrer"`; Drive URL returned HTTP 200 unauthenticated |
| 1 | Local resume PDF excluded from Git | DONE | `public/resume.pdf` added to `.gitignore` (file kept on disk) |
| 1 | Build no longer requires local PDF | DONE | `scripts/check-resume.mjs` now validates `hero.resumeUrl`; build passed with `public/resume.pdf` temporarily renamed (restored after); `dist/` has no resume.pdf |
| 1 | Dead-link guard still works | DONE | with `resumeUrl: "/nonexistent.pdf"` the script exits 1; restored value exits 0 |
| 1 | lint / test / build / check:links / lhci | DONE | lint 0 errors; test pass 1 fail 0; build `Complete!`; link-check OK (38 links); lhci "Done running autorun", exit 0 (earlier run scores: perf 100, a11y 96, best-practices 96, SEO 100) |
| 2 | Local folder is a Git repo | PENDING | Not a git repository (no `.git`). Needs `git init` per guide 5.3 |
| 2 | GitHub repo exists, public, `main` | DONE | GitHub API: full_name Ujjwalraj1808/portfolio, private=false, default_branch=main, size=0, `git ls-remote` returned no refs (empty repo) |
| 2 | profile.ts `portfolioRepo` + `portfolioProject.repoUrl` | DONE (uncommitted) | Set to `Ujjwalraj1808/portfolio` and `https://github.com/Ujjwalraj1808/portfolio` |
| 2 | Source secret scan | DONE | No API key / token / private key patterns found; no `.dev.vars` |
| 2 | Commit and push | AWAITING APPROVAL | See proposal in chat |
| 3 | Wrangler login | DONE | `npx wrangler whoami`: OAuth login, one account listed (email and account ID intentionally not recorded here); scopes include pages (write), workers_kv (write) |
| 3 | Pages project `portfolio` | DONE | `wrangler pages project list`: portfolio, domain `portfolio-7d2.pages.dev`, Git Provider: No (Direct Upload) |
| 3 | `GEMINI_API_KEY` secret (production) | DONE | `wrangler pages secret list`: GEMINI_API_KEY, value encrypted |
| 3 | KV binding `RATE_LIMIT` | PENDING (verify) | Not listable via Wrangler; confirmed by `/api/chat` returning `{"configured":true}` after first deploy |
| 3 | Production branch `main` | PENDING (verify) | Confirm in dashboard Deployments after first deploy |
| 4 | Workflows reviewed | DONE | ci.yml, deploy.yml, rebuild.yml: Node 22, `npm ci`, secrets `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` / `GITHUB_TOKEN`, `--project-name=portfolio --branch=main`, timeout 15, `deploy-production` concurrency, retention-days 7, S5 guard `Ujjwalraj1808/portfolio`, cron `17 2 * * *`. No changes needed |
| 4 | GitHub secrets exist | PENDING (verify) | Reported added by owner; cannot be read from here. Proven only when Deploy workflow authenticates |
| 4 | API token permission "Pages Write" sufficient | PENDING (verify) | Pages Write is the Pages edit permission used by `wrangler pages deploy`; proven only by a successful Deploy run. Not changing the token |
| 5-12 | Deploy, domain, redirect, WorkflowTrim, Search Console, audit | PENDING | Not started; depend on approval of commit/push |

## Differences from the guide / earlier assumptions

- Guide uses `portfolio.pages.dev`; the real Pages domain is `portfolio-7d2.pages.dev`.
- Guide requires `public/resume.pdf` at build time; replaced by the Drive-URL-aware check on the owner's instruction.
- Local Node is 24, guide and CI use 22. Not blocking.
- The project folder was never a Git repo, so there is no local history to preserve; the GitHub repo is empty.

## Files modified this session

- `src/data/profile.ts` (resumeUrl, portfolioRepo, portfolioProject.repoUrl)
- `src/components/Hero.astro` (external resume link opens in a new tab; markup otherwise unchanged)
- `scripts/check-resume.mjs` (validates hero.resumeUrl)
- `.gitignore` (adds `public/resume.pdf`)
- `README.md` (resume wording)
- `PROJECT_DEPLOYMENT_STATUS.md` (this file, new)

## Approvals received

None yet.
