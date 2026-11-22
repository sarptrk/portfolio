# portfolio STATUS (read AGENTS.md first, then this)

Last updated: 2026-11-22

## RESUME PROTOCOL
1. Read `/root/AGENTS.md`, then `AGENTS.md` here (incl. the Next.js note), then this file top to bottom.
2. Check "State" against reality: `git status`, `git log`, `gh repo view sarptrk/portfolio`. On a mismatch, stop and ask.
3. Continue at "Next steps". Nothing under "Open questions" is decided.

## The assignment (full brief: `/root/university/digital-production/brief.md`)
Digital Production, CIM M13, Prof. Marco Kuhn.
- **Deadline: submit repo link or zip + URL on the evening of 15 Dec; 5-min presentation with live demo on 16 Dec** (1 min story, 3 min demo, 1 min process & AI; 30-s backup screen recording).
- Mentoring with individual feedback: 25 Nov, 2 Dec.
- Graded on: technical (desktop + phone), usability, complexity & scope (pages, features, interactions), aesthetics that match his moodboard, demo + README.
- The README is graded: concept & audience, site structure, where AI helped and what Sarp decided himself, plus an AI declaration.
- Sarp must be able to explain every line ("understood line by line"). Keep the code readable; walk him through it before 16 Dec.
- Public site needs an Impressum (postal address) + privacy policy; fonts self-hosted; only own or licensed images.
- Homework due 11 Nov (Miro moodboard + content inventory): not done on time; moodboard built 2026-11-22 (/root/university/digital-production/moodboard/), content inventory = src/content/ + /root/career/cv/project-dossier.md.

## State
- Fresh start on 2026-11-22: a clean `create-next-app` 16.4.6 scaffold (`--empty`, TypeScript, Tailwind, ESLint, App Router, `src/`). The page says "Hello world!".
- three.js packages are not installed yet; they get added with the scene.
- Private repo: github.com/sarptrk/portfolio. Not deployed. No Vercel project. No domain.
- The old base (2026-11-12, wireframe hero + placeholder sections) is archived as a git bundle: `/root/archive/2026-11-22-portfolio-old-base.bundle` (`git clone` it to look).

## Decisions
- 2026-11-22, Sarp: start from 0; stack Next.js + React + Tailwind + three.js; host on Vercel; no backend; private GitHub repo; Autonomy 3.
- 2026-11-22, Sarp: class materials get skimmed for requirements only (he rates them as basic); the design and vibe come from him and Sam.
- Log every design decision Sarp makes here with a date: the graded README must say what he decided himself.
- 2026-11-22, Sarp: positioning is tech-first: games + AI (exact wording open). Story: coding since 14, Discord bots → online game servers → Roblox → dashboards (→ AI agents).
- 2026-11-22, Sarp: 3D direction = B + C mix: a living node network of agents "talking" to each other (server room / patch cables as a possible flavour), executed with Apple-level restraint (apple-design skill fully applied, premium).
- 2026-11-22, Sarp: goal is a public site with Impressum on his own domain; build and demo locally first.
- 2026-11-22: the 11 Nov moodboard homework was not done (Sarp skipped it); to be built now, before the 25 Nov mentoring.
- 2026-11-22, Sarp: dark mode.
- 2026-11-22, Sarp: projects = Sam, Santoro (incl. dashboard), Auahi, Derimak, Discord bots (5).
- 2026-11-22, Sarp: Sam builds the moodboard; Sarp pastes it into Miro and shares the link. Output: /root/university/digital-production/moodboard/.
- 2026-11-22, Sam (Sarp delegated the motion design, "keep it grounded, I have ADHD"): one network, three states. Hero: idle, slow breathing, a light pulse runs along a cable every few seconds (agents talking). Work: on scroll the network regroups into one cluster per project; the active cluster is lit, the rest dims. About/contact: it settles and goes quiet. Grounding rules: only one thing moves at a time; motion follows the scroll and never loops for attention; no motion behind body text; reduced motion = a still render; phones get fewer nodes, same idea.
- 2026-11-22, Sarp: role label keeps "developer" next to "creative technologist" (Sam's draft: "Developer & creative technologist · Games & AI"). Not "Creative Director" (reads inflated).
- 2026-11-22, Sarp: adjectives = alive · precise · cinematic.
- 2026-11-22, Sarp: project 5 = "Origins (2017–2022)": Discord bots + Minecraft servers in one story, "self-taught from 13" (Sarp confirmed 13 over 14).
- 2026-11-22, Sarp: Impressum, privacy page and 404 are built now, not at go-live (Impressum address stays a placeholder until the site goes public).
- 2026-11-22, Sarp: his photo goes on About; placeholder until he uploads it.
- 2026-11-22, Sarp: accent = A signal blue #3D8BFF ("my fav colour"). Rule (Sam): blue is the default tech accent, so it stays scarce: light pulses, focus states and one key word per screen; never whole buttons or backgrounds.
- 2026-11-22, Sarp: role label = "Developer & creative technologist · Games, AI & automation".
- 2026-11-22, Sarp: agreed the blue rule (pulses, focus states, max one highlighted word per screen; never buttons or big areas).
- 2026-11-22, Sarp: Sam and Derimak are framed openly as "I decide and review; my AI agent implements" (whoDidWhat field).
- 2026-11-22, Sarp: Minecraft server name stays off the site.
- 2026-11-22, Sarp: approved all project texts and the hero copy as drafted by Sam.
- 2026-11-22, Sarp: CV v6 gets the corrected Auahi line (co-owner, bought at ~25k, sold at 27k+).

## Open questions for Sarp
- Research done 2026-11-22: /root/career/cv/project-dossier.md (cv-facts corrected from it). Moodboard done: /root/university/digital-production/moodboard/ (board.png, cards/, miro-pack.zip, sources.md); Sarp pastes into Miro.
- Project + hero copy APPROVED by Sarp 2026-11-22 (src/content/projects.ts + site.ts). Auahi/Santoro/Minecraft conflicts resolved by Sarp (see cv-facts.md).
- Still open (2026-11-22): photo upload; Derimak family OK before going public (Sarp: "I think so"); ~5k Minecraft Discord stays off the site unless provable.
- Vercel: which account; he connects the GitHub repo once in the Vercel dashboard (or reconnects Vercel for Sam).
- Domain: sarpturker.com is taken until 2029. Free on 2026-11-10: sarpturker.de, .dev, .design, .net, .co, .me, .io. Buying needs his yes. Optional for the course.
- Submission: repo link (the prof needs access: add him as collaborator = Sarp's yes) or a zip.

## Next steps
1. Vibe talk with Sarp, then one design direction: type, colour, layout, the 3D concept. Moodboard (10–20 refs + 3 adjectives) comes out of it.
2. Site map for scope: home, project case-study pages, about/CV, Impressum, privacy, 404.
3. Content: write the copy in `src/content/` from `/root/career/cv/cv-facts.md`; Sarp approves.
4. Build: layout, 3D scene, motion. Lint, build, browser check at 1440 and 390 px. Show progress at mentoring on 25 Nov.
5. README (graded) + AI declaration; code walkthrough with Sarp; 30-s backup recording.
6. Deploy to Vercel only after Sarp's yes. Submit on 15 Dec.

## Log
- 2026-11-22: class materials read; brief extracted to `/root/university/digital-production/brief.md`.
- 2026-11-22: restarted from 0 (old base archived as bundle); new scaffold; Autonomy 3; private repo created; AGENTS/STATUS rewritten.
- 2026-11-12: first base built (wireframe 3D hero, placeholder content). Archived 2026-11-22.

Kanban card: t_00577362.
