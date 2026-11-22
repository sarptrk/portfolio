# portfolio STATUS (read AGENTS.md first, then this)

Last updated: 2026-11-22

## RESUME PROTOCOL
1. Read `/root/AGENTS.md`, then `AGENTS.md` here (incl. the Next.js note), then this file top to bottom.
2. Check "State" against reality: `git status`, `git log`, `gh repo view sarptrk/portfolio`. On a mismatch, stop and ask.
3. Continue at "Next steps". Nothing under "Open questions" is decided.

## State
- Fresh start on 2026-11-22: a clean `create-next-app` 16.4.6 scaffold (`--empty`, TypeScript, Tailwind, ESLint, App Router, `src/`). The page says "Hello world!".
- three.js packages are not installed yet; they get added with the scene.
- Private repo: github.com/sarptrk/portfolio. Not deployed. No Vercel project. No domain.
- The old base (2026-11-12, wireframe hero + placeholder sections) is archived as a git bundle: `/root/archive/2026-11-22-portfolio-old-base.bundle` (`git clone` it to look).

## Decisions
- 2026-11-22, Sarp: start from 0; stack Next.js + React + Tailwind + three.js; host on Vercel; no backend; private GitHub repo; Autonomy 3.
- 2026-11-22, Sarp: class materials get skimmed for requirements only (he rates them as basic); the design and vibe come from him and Sam.

## Open questions for Sarp
- The class brief: course name, hard requirements, deadline, how it's graded. Materials incoming.
- Vibe: references (games, films, sites), colours, type, what the 3D part is.
- Vercel: which account; he connects the GitHub repo once in the Vercel dashboard (or reconnects Vercel for Sam).
- Domain: sarpturker.com is taken until 2029. Free on 2026-11-10: sarpturker.de, .dev, .design, .net, .co, .me, .io. Buying needs his yes.

## Next steps
1. Skim the class materials when Sarp sends them; extract the hard requirements and deadline into this file.
2. Vibe talk with Sarp, then one design direction: type, colour, layout, and the 3D concept.
3. Content: write the copy in `src/content/` from `/root/career/cv/cv-facts.md`; Sarp approves.
4. Build: layout, 3D scene, motion. Lint, build, browser check at 1440 and 390 px.
5. Deploy to Vercel only after Sarp's yes.

## Log
- 2026-11-22: restarted from 0 (old base archived as bundle); new scaffold; Autonomy 3; private repo created; AGENTS/STATUS rewritten.
- 2026-11-12: first base built (wireframe 3D hero, placeholder content). Archived 2026-11-22.

Kanban card: t_00577362.
