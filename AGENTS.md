# portfolio: Sarp's personal portfolio site

Read `STATUS.md` (state, decisions, next step) before acting. Workspace-wide rules load from SOUL.md.

**Autonomy: 3.** Edit, test, commit and push to the repo `github.com/sarptrk/portfolio` (public since 2026-12-08) without asking.
**Still needs Sarp's yes:** buying or connecting a domain, and anything that costs money (paid plans, fonts, 3D models, assets).
**Fail closed:** if `STATUS.md` disagrees with git, the repo or the live site, change nothing and ask.

## Stack
Next.js 16 (App Router, `src/`, TypeScript), React 19, Tailwind 4, three.js via `@react-three/fiber` + `drei`. Static site, no backend, hosted on Vercel.

## Rules
- The repo is public: everything committed, including history, is visible to anyone. No secrets, no other people's contact details, no third-party images beyond what the live site already shows.
- Every claim about Sarp (roles, dates, numbers, links) traces to `/root/career/cv/cv-facts.md` or something he said in chat. Never invent clients, metrics or links.
- All site text lives in `src/content/`. Components hold no copy.
- The 3D layer is client-only, lazy-loaded, has a static fallback, and respects `prefers-reduced-motion`. Text stays readable and the page usable without WebGL.
- Done means: `npm run lint` and `npm run build` pass, and the page is checked in a browser at 1440 px and 390 px.
- Once the site is live, `main` deploys production: work on a branch and merge to `main` only after the checks pass.
- Commits use Sarp's GitHub noreply identity (set in the repo's local git config). Never commit `.env*` or secrets.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
