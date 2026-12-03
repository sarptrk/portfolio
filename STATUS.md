# portfolio STATUS (read AGENTS.md first, then this)

Last updated: 2026-12-03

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
- v1 built 2026-11-22/23 on `main` (pushed): home (hero → work with 5 project chapters → about teaser → contact), `/work/[slug]` ×5 (static via generateStaticParams), `/about` (origin timeline, photo + CV placeholders), `/contact`, `/impressum`, `/privacy`, 404 (`not-found.tsx`).
- 3D hero: `src/components/network/` (R3F scene lazy-loaded with `next/dynamic` ssr:false; SVG fallback from the same data). One scroll value drives it: `quiet` (0 in the hero, 1 once the About teaser, marked `data-scene-quiet`, arrives; was the Lanes section until 2026-11-26). Regroup/focus logic removed 2026-11-26 (ADR 0003).
- Home v2 merged to `main` 2026-11-26 (`1cd0d5e`): hero (buttons + Berlin time) → Lanes → cable map → light band (about + toolkit + languages + contact). `work-cable-map` (`67cadae`, merged into `main` since 2026-11-26, last merge 2026-12-03): Sam card dark with a lavender (#a394f0) lit edge + live dot, `/contact` dark, hero still picture waits 2.5 s. Fresh-eyes design review (Opus, 2026-11-26) in chat: top items are proof per project, project pages repeating the card, favicon/OG/CV basics, nav over the light band, hero contrast.
- Sarp's answers to the review (2026-11-26): (1) visuals: free rein (Santoro dashboard run locally on its own mock data, Sam capture, Origins repo); (2) NO "open to Werkstudent roles" line on the site; (3) CV download yes, phone removed: `public/sarp-turker-cv.pdf` = `/root/career/cv/2026-11-26-sarp-turker-cv-v7-web.pdf`, re-make when a new CV is approved; (4) Sam memory-test facts added to cv-facts; Derimak has 14 categories (cv-facts fixed). Also: "Self-taught since 13, starting with Discord bots" read unprofessional, so hero/meta/cards now date the start by year (since 2017); "at 13" stays once, in the /about intro.
- Done after the review: favicon (`app/icon.svg`, `apple-icon.png`), link preview (`app/opengraph-image.jpg` + alt, project pages inherit it via `parent`), card screenshots anchored top-left, no-WebGL shows the still at once, Work section `overflow-x-clip` (the card glow made the page scroll sideways below 1328 px; pre-existing). Home 7,286 px at 1440, 9,473 at 390.
- Project visuals (2026-11-26, Sarp: "free roam"): Santoro card = its staff dashboard, run locally from the private repo on its built-in mock data in a scratch clone (15 real-looking staff usernames swapped for made-up ones there; nothing pushed); gallery = leaderboard, promotions, the three.js landing page (`santoro-home.webp`, from the same repo). Skipped: promotion detail (shows a real Roblox headshot + empty states), rank progression (empty state). Origins card = `basic-bot.js` on GitHub (public, 2017-12, token is a placeholder). Project pages got captions, a gallery (`gallery`) and outbound links (`links`: Origins repo, derimak.com.tr). Captions marked DRAFT in projects.ts. Note: derimak.com.tr answers 403 to our server IP (known host WAF block, see Derimak STATUS); live for everyone else.
- Open from the review: Sam visual (needs a privacy-safe capture), Auahi visual (footage only with the buyer's OK), project pages = Context / What I did / Outcome (copy change: needs Sarp's OK), hero contrast and first pulse earlier.
- Home order changed 2026-11-26 (Sarp: "me should be in front rather than my project"; "about me is white there the other page has better design"): hero → About (dark, /about style: text + portrait, CV button, toolkit, languages; carries `data-scene-quiet`) → Lanes → cable map → Contact (dark, /contact style). The light band, the light nav (`nav-frame.tsx`) and the `paper` / `ink-dark` / `muted-dark` tokens are gone. About teaser text reworded so it doesn't repeat the hero's "since 2017" (DRAFT). Home 7,350 px at 1440, 9,612 at 390.
- Structure B, 2026-11-26 (Sarp: "b"; his problem: /about and /work pages repeated the home page): the home page is the trailer, subpages hold the depth, each fact lives in one place. Home About = short teaser (text, portrait, More about me, CV); toolkit moved to /about only (`toolkit` now in `about.ts`); languages only on /about. Cards = tagline + `outcome` (one line); the `summary` moved off the cards. Project pages show `caseStudy` (Context → What I built → Result) when a project has one, else the summary. Santoro case study drafted from cv-facts + project-dossier; the other four still show their summary. All five `outcome` lines and the Santoro case study are DRAFT until Sarp reads them. Home 6,267 px at 1440, 7,515 at 390.
- Six projects + case studies for all, 2026-11-26 (Sarp: "santoro case looks nice, do it for the others, add more projects, Minecraft etc."; "add a case study for Sam too, something to fill the image, nothing private"): Origins = Discord bots only (2017–2019); new `minecraft` project (2019–2022, name/Discord size/peak not published); every project has `caseStudy` + a picture. New pictures drawn for the site (sources in scratch `visuals/*.html`, rendered at 2400x1500): Minecraft network diagram, Auahi member chart (Wayback numbers), Sam wiring diagram + memory bake-off table; Derimak gets an old-theme "before" shot (audit screenshot, no contact data). `CLUSTER_COUNT` 5 → 6 (hero network + cluster marks, viewBox now computed). Observed Sam facts added to cv-facts. All new copy DRAFT. Home 6,887 px at 1440, 8,195 at 390. V6/Voriana stay as one /about timeline line (no material for a case study).
- Dependencies (pinned exactly): three 0.187.0, @react-three/fiber 9.8.2, @react-three/drei 10.7.9, geist 1.9.2, @types/three 0.187.0 (dev).
- Checks passed 2026-11-23: `npm run lint`, `npm run build`; browser at 1440×900 and 390×844 (all pages, home states, reduced motion, no-WebGL fallback). Captures: `/root/.hermes/cache/scratch/portfolio-v1/` (scratch, pruned after 24h idle).
- Draft copy waiting for Sarp's approval: `src/content/ui.ts`, `about.ts`, `contact.ts`, `legal.ts`. Impressum/privacy postal address is a visible placeholder.
- Private repo: github.com/sarptrk/portfolio. Vercel project `portfolio` in team sarps-projects00 (Hobby), Git-linked, previews only (see Decisions 2026-11-23). No production deploy. No domain.
- The old base (2026-11-12, wireframe hero + placeholder sections) is archived as a git bundle: `/root/archive/2026-11-22-portfolio-old-base.bundle` (`git clone` it to look).

## Decisions
- 2026-11-22, Sarp: start from 0; stack Next.js + React + Tailwind + three.js; host on Vercel; no backend; private GitHub repo; Autonomy 3.
- 2026-11-22, Sarp: class materials get skimmed for requirements only (he rates them as basic); the design and vibe come from him and Sam.
- Log every design decision Sarp makes here with a date: the graded README must say what he decided himself.
- 2026-11-22, Sarp: positioning is tech-first: games + AI (exact wording open). Story: coding since 13 (Sarp corrected 14 → 13), Discord bots → online game servers → Roblox → dashboards (→ AI agents).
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
- 2026-11-23, Sarp: handed the remaining copy (nav, about, contact, legal, 404) to Sam: "you can make them".
- 2026-11-23, Sarp: Santoro platform = ~30% written by him, ~70% by Claude Code under his direction; site and CV say so openly.
- 2026-11-23, Sarp: Impressum uses his dorm postal address (street, number, postcode, city; no apartment number). Address itself still to come from him.
- 2026-11-23, Sarp: Vercel reconnected (local MCP); a preview deploy is fine. Production stays his call: `vercel.json` `ignoreCommand` skips every production build until he says go live (then delete that line). Previews: push to branch `preview` (or any non-main branch).
- 2026-11-23, Sarp: use his CV photo on the site, B&W or colour up to Sam. Sam chose B&W with the background removed (colour skin tones fought the graphite palette and the one-blue rule); transparent webp so the page sets the background.
- 2026-11-23, Sam: first preview READY (dpl_GjMEvtEd1HNPuTLB8AhChLfsPtVY) at https://portfolio-git-preview-sarps-projects00.vercel.app (Vercel Authentication on: Sarp logs in, or Sam makes a 23 h share link with the Vercel MCP `get_access_to_vercel_url`). The MCP's `create_git_project` claimed a preview but started a PRODUCTION build; the guard cancelled it. If a push to `preview` creates no deployment, create one with MCP `create_deployment` (gitSource github sarptrk/portfolio ref preview, no target).
- 2026-11-22, Sam (builder): agents are small rounded metal modules with a glass top and a status LED; cables are dark rubber tubes (cubic curves) that leave and enter through the modules' side ports, with plugs, and sag more the longer they are.
- 2026-11-22, Sam (builder): lighting is a studio setup built from drei Lightformers (no HDR file to download); no postprocessing (no bloom), the pulse glow is a sprite + small point light.
- 2026-11-22, Sam (builder): the canvas renders on demand only (frameloop "demand"): frames are drawn while something moves and stop when the scene is still; paused when off screen. DPR capped at 1.5 (1.25 on phones).
- 2026-11-22, Sam (builder): hero pulse every ~3.2 s, one cable at a time; the pulse is cancelled while scrolling (one motion at a time). In the work section each newly focused cluster gets one single pulse, no loop. Breathing (slow bob, ~9 s) only in the hero.
- 2026-11-22, Sam (builder): one project per screen ("chapter"); the chapter closest to the screen centre sets the lit cluster; cables between clusters fade out during the work section; the quiet state dims everything to ~20% from the about teaser on.
- 2026-11-22, Sam (builder): desktop puts the network right of the text with a left-side gradient scrim; phones put it in the top part of the screen with the text card below. Phones: 3 modules per cluster instead of 4, fewer cable segments.
- 2026-11-22, Sam (builder): reduced motion = the scene jumps straight to each state and stays still (no breathing, no pulses, no easing); smooth scroll off.
- 2026-11-22, Sam (builder): project pages show a small 2D "cluster map" with the project's cluster lit, dashed screenshot placeholders (no fake images), and prev/next that wraps around.
- 2026-11-22, Sam (builder): About timeline drawn as one vertical "cable" with a node per step; only the last node ("now") is blue. The Download CV button is visibly disabled with a note.
- 2026-11-22, Sam (builder): 404 = an unplugged patch cable with the last bit of blue light, pure SVG, no motion.
- 2026-11-22, Sam (builder): Tailwind colour token for the background is `graphite` (not `base`: `text-base` would clash with the font-size utility).
- 2026-11-26, Sam: the reflective floor (drei MeshReflectorMaterial) was tried four times and dropped: it either read as a grey haze or showed nothing, and it costs a second render pass. Replaced by a faint pool of light under the network (one textured plane, desktop only, dims with `quiet`). Deviates from Sarp's 2026-11-23 "faint reflective floor": needs his OK.
- 2026-11-26, Sam: cables got a clearcoat (thin bright edge from the studio lights) and the pulse is bigger and brighter (glow sprite 0.55 -> 0.8, light 1.2 -> 2.4). frameloop stays "demand", no postprocessing.
- 2026-11-26, Sam: phone camera pulled back (distance 22 -> 27) so the network sits fully above the hero text; the phone still picture shrinks to the top third for the same reason.
- 2026-11-26, Sam: Lanes list project slugs (never titles); a wrong slug stops the build. The scene goes quiet when the Lanes arrive (ADR 0003: 3D only in the hero).
- 2026-11-26, Sam: light tokens `paper` #f5f5f7, `ink-dark` #1d1d1f, `muted-dark` #6e6e73 (contrast 4.66:1 for muted on paper). The focus ring stays blue on light (3.04:1). (Removed 2026-11-26 with the light band.)
- 2026-11-26, Sam: the Derimak screenshot is cropped below the site's top bar, so the company phone number and email are not on Sarp's site.
- 2026-11-26, Sam: project pages show the real screenshot when there is one (Derimak, Santoro). No placeholders anymore: Auahi will never have screenshots (Sarp), so cards without one show a zoomed drawing of the project's own cluster (`ClusterMark zoom`).
- 2026-11-26, Sam (Sarp: "decide something else"): the light pool replaces the reflective floor for good.

- 2026-12-03, Sarp: the six case studies are okay (DRAFT marks removed in projects.ts).
- 2026-12-03, Sarp: Impressum address = Köpenicker Str. 43, 10179 Berlin (no apartment number); in legal.ts.
- 2026-12-03, Sarp: no domain for now, the site goes live on a free `*.vercel.app` address (sarpturker.de and sarptrk.com were both free on 2026-12-03, for later). Current production domain Vercel assigned: portfolio-gules-eight-vbi88y0mbq.vercel.app; proposed nicer free alias: sarpturker.vercel.app (needs his OK).

## Open questions for Sarp
- Research done 2026-11-22: /root/career/cv/project-dossier.md (cv-facts corrected from it). Moodboard done: /root/university/digital-production/moodboard/ (board.png, cards/, miro-pack.zip, sources.md); Sarp pastes into Miro.
- Project + hero copy APPROVED by Sarp 2026-11-22 (src/content/projects.ts + site.ts). Auahi/Santoro/Minecraft conflicts resolved by Sarp (see cv-facts.md).
- Still open (2026-11-22): Derimak family OK before going public (Sarp: "I think so"); ~5k Minecraft Discord stays off the site unless provable.
- Domain: sarpturker.com is taken until 2029. Free on 2026-11-10: sarpturker.de, .dev, .design, .net, .co, .me, .io. Buying needs his yes. Optional for the course.
- Submission: repo link (the prof needs access: add him as collaborator = Sarp's yes) or a zip.

## Next steps
### RESUME HERE (written 2026-11-26, home v2 merged to main)
Home v2 steps 1-5 of `docs/plan-home-v2.md` are built, one commit per step, each with a READY Vercel preview, plus a review-fix commit (reviewer subagent, GPT route). Sarp answered the OK list on 2026-11-26 and said yes to the merge: `work-cable-map` is fast-forwarded into `main` (production builds stay cancelled by vercel.json; the live preview is still `main:preview`, not pushed by Sam).
Sarp's answers 2026-11-26: (1) copy OK as is, including "Agents that do real work": DRAFT header removed from home.ts; (2) merge: yes; (3) Santoro screenshot taken by Sam from the public santororoblox.com hero (no cookie click, banner hidden for the shot); Auahi: no screenshots will come, so cards without a screenshot show a zoomed drawing of the project's own cluster and the dashed "Screenshot coming" placeholders are gone; (4) Impressum address: not now; (5) floor: Sam decides, the light pool stays; (6) Skills section added to /root/career/cv/cv-facts.md from CV v7.
Commits: 8e9d360 (1: quiet-only scene), 1e35fe6 (2: hero buttons, Berlin time, polish), b75b619 (3: Lanes), 34e8a0a (4: light about + contact), eb0eb37 (5: tighter cable map), 6377d90 (review fixes).
Home height at 1440: 7,359 px before -> 7,315 px after (Lanes + toolkit added, cable gaps 36 -> 26svh). 390: 8,214 -> 9,432 px (9,449 px after the Sam card change) (Lanes and the light band stack on phones).
Was waiting for Sarp's OK (all answered 2026-11-26, see above): (1) draft copy in src/content/home.ts (button labels, Lanes texts, toolkit; "Agents that do real work" is plural while he runs one main agent); (2) merge to main; (3) Santoro + Auahi screenshots; (4) Impressum address; (5) the floor: a faint light pool instead of the reflective floor he approved on 2026-11-23 (see Decisions); (6) toolkit traces to CV v7 Skills, not cv-facts.md: add a Skills line to cv-facts.md (outside this repo, Sam did not touch it); (7) the Derimak screenshot was cropped to drop the company's phone/email bar.
Next: push `main:preview` when Sarp wants the protected preview updated; then /process page, README, Impressum address (when he has it), optional Santoro dashboard screenshots from him.

### Older resume note (2026-11-23 ~01:00, Sarp hit his Claude limit)
Done today: copy approved (all of src/content), CV v7 = current CV, portrait on /about (B&W cut-out), Vercel project + protected preview (push `main:preview`; production builds auto-cancelled by vercel.json).
Sarp's feedback on v1: likes the dark theme, the Apple-level restraint and one page per project. Problems he named: (1) the home Work scroll feels repetitive (same network 5x, only the lit cluster changes); (2) "it's all black now" — wants some white / other colours; (3) "pages seem less", unsure what to add.
Decided:
- 2026-11-23, Sarp: YES to the hero polish pass: edge/rim light on the cables, a faint reflective floor, a stronger blue pulse (pulse is a sanctioned blue use).
- 2026-11-23 (later), Sarp: AGREES with points 1-5 below, BUT wants to KEEP the current Work scroll: one project per screen, text left + its lit network cluster right (his screenshot = the Sam chapter). He liked it and feared losing it. Nothing was removed (home unchanged since ccc5439).
  => Point 2 is NOT "replace the network with a pinned screen". Merge instead: keep one chapter per project with the cluster; add the project's real visual INTO that chapter (e.g. the lit cluster plugs into a small glass screen showing the image, or the image sits beside/under the cluster), plus the per-project colour wash (point 3), so chapters stop looking identical. Show Sarp a mock of ONE chapter before building all five.
  He also showed the /about Origin timeline: keep it as it is.
- 2026-11-23 (latest), Sarp's OWN layout idea, with a hand sketch (/root/university/digital-production/process/2026-11-23-sarp-sketch-work-cable-map.png): merge the /about Origin timeline with the Work chapter look. Work becomes a top-to-bottom "cable map": each project = a small node + a big card in the chapter design (card by card); one cable snakes down the page from node to node (S-curve between cards), animated on scroll. THIS SUPERSEDES the amendment above as the plan for Work, pending Sam's mock.
  Sam's take (to confirm with him): cards alternate left/right on desktop for rhythm; the cable is a 2D SVG path that draws itself with the scroll (blue pulse = the drawing head, a sanctioned blue use); a node lights and its card rises in when the cable reaches it; one motion at a time; reduced motion = cable fully drawn, cards static; phones = one column with the cable on the left edge (like the timeline). Cards carry the real project visual + the project's colour wash (point 3) instead of five more 3D clusters, so the 3D network stays the hero's (point 1). Nice-to-have: one cable leaves the hero network at the bottom and becomes the snaking cable. Risk: /about's timeline then repeats the same idea; keep /about's version plain and the home one rich.
  BUILT 2026-11-26 on branch `work-cable-map` (not merged; waiting for Sarp's look): all five as real code, not a static mock, since the cable only makes sense in motion. As in his sketch: node left, card right, one column (no left/right alternation: that broke the "one cable" read), the cable swings out right in each gap between cards. Order = chronological (Origins 2017 -> Sam 2026). Each project has a `tone` in projects.ts (Origins amber, Auahi green, Santoro tomato, Derimak tan, Sam light): card tint + glow + node colour. Blue = only the travelling tip of the cable. Sam is the one light card. Derimak card has a real screenshot (from the local clone :8083; the live site 403s this server's IP, same theme). The other four say "Screenshot coming". Code: `src/components/home/cable-map.tsx` (SVG path measured from the cards, lit with stroke-dashoffset down to 60% of the screen), CSS states in globals.css. Removed `project-chapter.tsx`.
- 2026-11-26, Sarp: also likes palmdevs.me (first page = who/what/where + work, about, contact on one page). Inspiration, not a copy. Plan: `docs/plan-home-v2.md` (hero buttons + Berlin time, Lanes = the headline's games/tools/AI agents, cable map, Toolkit chips, light about + contact; draft copy needs his OK). Domain model started: `GLOSSARY.md`, `docs/adr/0001-0003`. Sarp: build mocks in the real Next.js app on the branch, not separate HTML.
  Done 2026-11-26 on the branch: regroup/focus logic removed, hero polish, light about/contact (see RESUME HERE). Still open: merge (his go), /process, real screenshots.
Points 1-5 (Sarp agreed 2026-11-23; point 2 amended as above):
1. Hero stays dark with the network (signature, first screen only).
2. Work = pinned "stage" (Apple sticky-media pattern): text left, one big glass screen right; a cable from the network plugs into it and the network goes quiet; each project shows its own REAL visual, scroll-scrubbed crossfade + slight scale between projects.
3. Per-project muted colour wash that shifts with scroll, never blue: Derimak warm leather tan, Auahi rainforest green, Santoro tomato red, Origins terminal amber, Sam = the light/white chapter.
4. About teaser + Contact (and maybe /about) go light: #F5F5F7 background, graphite text. Portrait is transparent webp, works on light too.
5. One new page: /process (making-of: moodboard, Sarp's vs AI's dated decisions, how the 3D works) — maps to the grading (process + README). No other pages (would be padding).
6. Grounding rules unchanged: one motion at a time, scroll-driven, reduced motion = instant swaps.
Visuals: Sam can capture Derimak live site, Sam's dashboard/Kanban (sanitised), Origins 2017 bot code. NEED FROM SARP: Santoro dashboard screenshots, Auahi in-game screenshots (placeholders until then).
Also waiting on Sarp: Impressum postal address (street + number + postcode + city, no apartment no.; he agreed to the dorm address).
Build plan once he says go: hero polish + stage/colour/light sections + /process via one `builder` subagent (brief like the v1 build: read AGENTS/STATUS/Next docs, apple-design + scrollcraft + popular-web-designs skills, verify 1440/390 + reduced motion, commit on main, push main:preview). Sam checks screenshots himself before showing Sarp.

1. Sarp reviews v1 locally (`npm run build && npm run start`) and the draft copy files (ui, about, contact, legal); show at mentoring on 25 Nov.
2. Hero polish from his feedback (module look, pulse colour/strength, framing). Real screenshots per project replace the placeholders; his photo on About.
3. Before going public: postal address in legal.ts, check Vercel's address / US transfer basis / log retention, CV PDF without phone number (or keep the button disabled).
4. README (graded) + AI declaration; code walkthrough with Sarp; 30-s backup recording.
5. Production deploy only after Sarp's yes (remove the ignoreCommand guard in vercel.json). Submit on 15 Dec.

## Log
- 2026-12-03: /process "A still fallback" corrected with Sarp's yes: reduced motion keeps the 3D holding still; only no-WebGL gets the SVG (network-stage.tsx).
- 2026-12-03: Sarp confirmed /process and /impressum are approved (DRAFT markers removed) and said yes to the privacy intro "no contact form that sends data to a server" (the /contact form is mailto only). Deck dropped: the presentation runs on the live site, /process covers the process minute.
- 2026-12-03: stale comments fixed (work-section, layout OG file name, impressum "before public") and STATUS State lines 22-23 brought up to date, found by the walkthrough audit. Comment-only, lint + build green.
- 2026-12-03: the production guard also lived in the Vercel project settings (Ignored Build Step); cleared via the Vercel MCP, so `main` now builds production.
- 2026-12-03, Sarp: "go" for production. `vercel.json` (the ignoreCommand guard that skipped production builds) removed; `main` now deploys to https://sarpturker.vercel.app.
- 2026-12-03, Sarp: the mailto contact form + email is enough for a personal portfolio (§ 5 DDG second channel: his call, not a company site). Web3Forms path removed so there is less code to explain.
- 2026-12-03: Process added to the header nav (Sarp); nav tightened on phones so four links fit at 360 px. Contact form on /contact (Sarp: "contact form without backend"): mailto mode now; setting `contactForm.accessKey` (Web3Forms, needs Sarp to sign up) switches it to real delivery and adds the "Contact form" privacy section. Reason: § 5 DDG wants a second quick channel besides email; a mailto form is still email.
- 2026-12-03: Sarp checked /privacy: approved. Notice date set to 3 Dec 2026. Impressum not yet read.
- 2026-12-03: merged `cleanup` (§7 walkthrough spots: real 3D pause past the hero / hidden tab, named constants, one ACCENT constant in src/lib/accent.ts, cable-map effect split, `cacheComponents`/`partialPrefetching` removed so every route is fully static; side effect: the home 3D remounts on back-navigation) and `process-page` (/process, linked from footer + /about; copy DRAFT until Sarp reads it). Sam fixed two claims on /process (no 'skipped homework'/'pasted into Miro'; pause wording) and README 'sketch on paper' (it is a digital drawing). Checked: tsc, lint, build, /work/xyz 404, 1440 + 390 no sideways scroll. `metadataBase` set (sarpturker.vercel.app alias added). Production deploy still waits for Sarp's go.
- 2026-12-03: `work-cable-map` fast-forwarded into `main` (ebe22ec; Structure B, six projects, case studies; copy still DRAFT until Sarp reads it); lint + build green. Kuhn's go-public docs read: Vercel is his "Path C". Finish list + Sarp's to-dos: `/root/university/digital-production/plan.md` → "Finish list". Build warning: `metadataBase` unset (set at go-live).
- 2026-11-26: Sarp answered the OK list; Santoro screenshot, zoomed cluster pictures, DRAFT removed, cv-facts Skills added; work-cable-map merged (fast-forward) into main.
- 2026-11-26: home v2 steps 1-5 + review fixes on `work-cable-map` (8e9d360..6377d90), each pushed with a READY preview; lint + build passed every step; checked at 1440x900 and 390x844, with reduced motion and with WebGL off. Reviewer (GPT route) findings fixed except the two that need Sarp (draft copy, cv-facts Skills line).
- 2026-11-26: Work section rebuilt as Sarp's cable map on branch `work-cable-map`; lint + build passed; checked at 1440 and 390 and with reduced motion.
- 2026-11-23: v1 built and pushed (pages, 3D network hero, fallback, legal drafts); lint + build + browser checks at 1440/390 passed.
- 2026-11-22: class materials read; brief extracted to `/root/university/digital-production/brief.md`.
- 2026-11-22: restarted from 0 (old base archived as bundle); new scaffold; Autonomy 3; private repo created; AGENTS/STATUS rewritten.
- 2026-11-12: first base built (wireframe 3D hero, placeholder content). Archived 2026-11-22.

Kanban card: t_00577362.
