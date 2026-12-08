# Sarp Türker · portfolio

**I build games, tools and AI agents.** This is my portfolio site: who I am, six projects from 2017 to now, and how to reach me.

- Live: https://sarpturker.vercel.app
- Moodboard: in my hand-in ZIP as `moodboard.png` (17 cards). Prof. Kuhn said a PNG is fine instead of a Miro link. It's not in this repo because 11 of the cards are screenshots of other people's sites. Every source and licence is listed in `docs/moodboard/sources.md`.
- Course: Digital Production (CIM M13), Prof. Marco Kuhn, SRH Berlin, winter term 2026/27

## Concept and audience

**Who it is for:** people who might hire me or build something with me: studios, teams and founders building games, AI agents and creative tech, mostly in Berlin.

**What they should think after one minute:** this person has been building real things since 2017, and he builds with AI the way a lead works with a team.

**The idea:** the first screen is a living network of agents. Small modules are joined by cables, and every few seconds a pulse of light runs along one cable: two agents talking. That is literally what my newest project does, and it turns the headline into a picture. Further down, one cable runs down the page and connects my projects in the order they happened, so the site tells my story from my first Discord bot to the AI agent that runs on my server.

**Three adjectives from the moodboard:** alive · precise · cinematic.

## From moodboard to site

The moodboard has 17 cards: 11 reference sites, 2 photos (patch cables, fibre-optic light), type, colour, the hero concept and the page flow. What I took from it:

| Moodboard | On the site |
|---|---|
| Apple, Linear, Vercel: precise dark UI, big type, restraint | Graphite background, Geist type, lots of space, one thing moving at a time |
| igloo inc., Lusion, Active Theory: 3D worlds | A real 3D hero (three.js), kept to the first screen |
| Patch cables + fibre-optic photos | Modules with rubber cables, plugs and sag; light travels inside them |
| Colour card: graphite + one accent | **Signal blue #3D8BFF** is the only accent and it means "live": light in a cable, focus rings, one word per screen. Never a button or a big area |
| Geist + Geist Mono | Sans for the voice, mono for labels and data |

## Site structure

The home page is the trailer; the subpages hold the depth. Every fact lives in one place.

| Route | What is on it |
|---|---|
| `/` | Hero (3D network, headline, two buttons, Berlin local time) → **About** teaser (short text, portrait, CV download) → **What I build** (Games, Tools, AI agents, each linking to its projects) → **Work** (the cable map: six project cards on one cable, each with a tagline and one outcome line) → **Contact** |
| `/work/[slug]` | One page per project (Origins, Minecraft network, Auahi, Santoro, Derimak, Sam): a case study (context → what I built → result), role, period, stack, an honest "who did what", a screenshot or a picture drawn for the page, a gallery where there is one, outbound links, previous/next |
| `/about` | Portrait, intro, the origin timeline (2017 → now), toolkit, education, languages, CV download |
| `/contact` | Email, GitHub, LinkedIn, and a contact form that opens your own mail app with the message filled in (mailto, nothing is sent to a server) |
| `/process` | How this site was made: moodboard adjectives and colour, my sketch, v1 → v2, the dated decisions, how the 3D works |
| `/impressum`, `/privacy` | Legal pages, linked in the footer of every page |
| 404 | An unplugged patch cable with the last bit of blue light |

**Features and interactions**
- 3D hero network: breathing modules, a light pulse every ~3 s, settles and goes quiet when you scroll on
- Cable map: the cable draws itself as you scroll; each stop lights up in the project's own colour as the cable reaches it
- Project colours: each project has a muted tone (amber, olive, green, tomato, tan, lavender) for its card, glow and node
- The project running right now (Sam) has a lit edge and a live dot
- Lanes: the headline's three words become three entry points into the projects
- Live Berlin time in the hero
- Previous/next between project pages (wraps around)
- CV download (PDF, no phone number)
- Contact form without a backend: name, email and message become a prefilled email in your own mail app
- A small map of the network at the top of each project page, with that project's cluster lit
- Keyboard: skip link, visible focus rings on everything you can click

**Works for everyone**
- **Phone:** own layout at 390 px. The network moves to the top with fewer modules; the cable runs down the left edge
- **Reduced motion** (system setting): the 3D holds still (no pulses, no breathing), the cable is drawn in full, nothing animates
- **Reduced transparency** (system setting): the frosted header turns solid
- **No WebGL:** a still SVG drawing of the same network, built from the same data. All text works without the 3D
- **Battery:** the 3D only draws a new frame when something moves, and stops once you scroll past the hero or switch tabs

## How it is built

Next.js 16 (App Router, static pages), React 19, TypeScript, Tailwind CSS 4, three.js through `@react-three/fiber` and `drei`. No backend. Hosted on Vercel.

**Why Vercel and not GitHub Pages:** the course guide lists three ways to go public; cloud platforms are path C, and it names Vercel the best fit for Next.js. Every push builds the site, every branch gets its own preview link, and the free plan covers a personal, non-commercial site.

- All text lives in `src/content/`. Components hold no copy, so I can change words without touching code.
- The 3D (`src/components/network/`) loads only in the browser, after the page is already readable.
- Fonts are self-hosted (Geist through the `geist` package). Nothing loads from Google Fonts or other third-party servers.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static build
npm run start   # serves the build locally
```

## Process

1. **Moodboard** (22 Nov): 17 references, three adjectives, the accent colour.
2. **v1** (22–23 Nov): every page, the 3D hero, legal pages, checked at 1440 px and 390 px.
3. **My review of v1:** I liked the dark look and one page per project. I didn't like that the work section showed the same 3D network five times ("repetitive"), that everything was black, and that the pages felt thin.
4. **My sketch** (23 Nov): I drew the cable map myself: the about-page timeline merged with the project cards, joined by one cable.
   ![My sketch of the cable map](docs/process/2026-11-23-sarp-sketch-work-cable-map.png)
5. **v2** (26 Nov): the cable map, the lanes, real screenshots. The 3D now lives only in the hero.
6. **v3** (26 Nov): me first, then the projects; the home page became a trailer and the depth moved to the subpages. Every project got a case study; Minecraft became its own project; projects without shareable screenshots got pictures drawn for them.
7. **Going public** (3 Dec): the course's guide to publishing read and checked against the site; Impressum and privacy completed; live on a free Vercel address.

Every design decision is logged with a date in `STATUS.md`; the bigger ones have their own short record in `docs/adr/`. The `/process` page on the site tells the same story to a visitor.

## Process shots

All of them are in this repo under `docs/process/`.

| File | What it is |
|---|---|
| `2026-11-23-sarp-sketch-work-cable-map.png` | my sketch: the origin timeline merged with the project cards, joined by one cable |
| `2026-11-23-v1-hero-desktop.png` | v1 hero at 1440 px |
| `2026-11-23-v1-hero-phone.png` | the same hero at 390 px |
| `2026-11-23-v1-work-sam-desktop.png` | v1 work section: one chapter per project, the Sam chapter |
| `2026-11-23-v1-work-chapter-sam.png` | the same chapter in a wide capture, text and network side by side |
| `2026-11-23-v1-project-santoro-phone.png` | a v1 project page on a phone |
| `2026-11-23-v1-about-origin-timeline.png` | v1 `/about`: the origin timeline as one vertical cable |
| `2026-11-26-home-v2-wireframe.html` | the v2 wireframe: every block of the home page in order |
| `2026-11-26-v2-hero-pulse-desktop.png` | v2 hero, with a pulse running along a cable |
| `2026-11-26-v2-cable-map-phone.png` | v2 cable map on a phone: one column, cable down the left edge |
| `2026-11-26-v2-cable-map-santoro-desktop.png` | v2 cable map at the Santoro card, desktop |

## What I decided, and what the AI did

I worked with **Sam**, my own AI agent (Hermes Agent, running Claude models by Anthropic). I directed, decided and reviewed. Sam wrote most of the code, ran the checks and drafted copy for me to approve.

**I decided:**
- Start from zero; the stack (Next.js, React, Tailwind, three.js, Vercel); no backend (22 Nov)
- Dark mode; tech-first positioning (games, AI and automation); the adjectives alive · precise · cinematic (22 Nov)
- The hero idea: a living network of agents talking, with a server-room/patch-cable feel, "Apple-level restraint" (22 Nov)
- Signal blue as the accent, and the rule that it stays scarce (22 Nov)
- The projects, their order and every project text; my role label, "Developer & creative technologist", not "Creative Director" (22 Nov)
- To say openly where AI did the work: on Santoro I wrote about 30% of the code; on Sam and Derimak my agent implements and I decide (22–23 Nov)
- After v1: rejected the repetitive 3D work section and sketched the cable map myself (23 Nov)
- Me before my projects on the home page, and the home page as a short trailer with the depth on subpages (26 Nov)
- Split Origins into the Discord bots and the Minecraft network; a case study for every project (26 Nov)
- My CV photo on the about page; no phone number on the site; the Minecraft server name stays off (22–26 Nov)
- No "open to work" line on the site; date my start by year (2017), not by my age (26 Nov)
- Go live on a free Vercel address for now instead of buying a domain (3 Dec)

**Sam decided (and I approved or changed):**
- The motion rules ("only one thing moves at a time", scroll-driven, no loops for attention) after I asked for it to be grounded because I have ADHD
- Materials and lighting of the 3D (metal modules with glass tops, rubber cables, studio light without an HDR file)
- Performance choices (render on demand, capped pixel ratio, fewer modules on phones)
- Project colours and contrast checks
- The portrait in black and white with the background removed (I left colour or B&W to Sam)
- The drawn pictures for projects whose real screens are private or gone

**Accepted, changed, rejected** (what I did with the AI's proposals)

| Proposal | What I did | Why |
|---|---|---|
| v1 work section: 3D chapters, one lit cluster per project | Rejected | Same network five times; felt repetitive |
| Sam's fix: a pinned "stage" with crossfading screenshots | Rejected for my own sketch | It hid the progression from 2017 to now, which is the point |
| Cards alternating left and right on the cable map | Tried, dropped; kept my one-column sketch | The cable stopped reading as one line |
| A reflective floor under the network | Approved; Sam dropped it after four tries, I let Sam pick the replacement | It read as grey haze; a soft pool of light under the network replaced it |
| Light sections for about and contact (my own request after v1) | Tried, then changed back to dark | The dark design of the other pages looked better |
| Sam's project card as the one light card | Changed | Too loud; now dark with a lit edge and a live dot |
| "Self-taught since 13" in the hero | Changed | Read unprofessional; the start is dated 2017 instead |
| Draft texts for nav, about, contact, legal, case studies | Accepted | I handed the wording over and checked the facts |

## AI declaration

The course rule is "designed by you, built with AI, understood line by line". This is the split, in the shape the course guide asks for: which tool, what for, where.

| Tool | Used for, and where |
|---|---|
| Sam, my own agent (Hermes Agent by Nous Research, Anthropic Claude Opus and Sonnet for the build) | most of the code: the routes in `src/app/`, the 3D hero in `src/components/network/`, the cable map, the build and the browser checks |
| DeepSeek models | part of the code, and second opinions on diffs |
| OpenAI GPT through Codex, and DeepSeek again | code and design reviews in November |
| SubQ Savant (a long-context model) | read-only audits: the code walkthrough guide against the code (3 Dec) and these docs against the code (7 Dec, `docs/audits/`) |
| Self-hosted Honcho | Sam's memory, running on my own server |

**The AI did:** wrote most of the code, ran `npm run lint`, `npm run build` and the browser checks at 1440 px and 390 px, drafted the interface copy, laid out the moodboard, drew the pictures that are not screenshots, and wrote the first draft of this README.

**I did:** the concept, the design decisions listed in the section above, the sketch of the work section, the accept, change and reject calls in that table, and the final approval of every text on the site.

**No image generator was used.** The hero network is code (three.js). The project pictures that are not screenshots are HTML and CSS rendered to image files. The screenshots are real screens of my own projects. The portrait is my photo.

**The record:** every step is one commit in the repo history, the decisions with their dates are in `STATUS.md`, and the walkthrough notes are in the course folder.

**What I checked:** Sam ran `lint` and `build` on every change and checked the site in a browser at 1440 px and 390 px, with reduced motion and with WebGL off. I looked at each version and said what changed: v1 on 23 Nov, v2 on 26 Nov, the texts and pages on 3 Dec. All facts about me come from my CV notes. I go through every file with Sam on 9 and 10 December, using the walkthrough notes in the course folder, before I hand this in.

## Legal and credits

- Impressum and privacy policy: `/impressum`, `/privacy` (footer of every page).
- Fonts: Geist and Geist Mono by Vercel, SIL Open Font License 1.1, self-hosted.
- Images: my own portrait; screenshots of my own projects (Derimak, my family's company, cropped so no company phone or email shows; Santoro, my own platform, run locally on its demo data); diagrams and charts drawn for this site. Moodboard references are used only on the moodboard, which is not in this repo.
- Code libraries: Next.js, React, three.js, @react-three/fiber, drei (MIT licence).

## Repo map

```
src/app/          routes (one folder per page)
src/components/   UI; network/ = the 3D hero, home/ = home sections
src/content/      every word on the site, plus project images
docs/adr/         short records of the big design decisions
docs/process/     my sketch and process shots
docs/moodboard/   the moodboard's sources (the board itself is in the hand-in ZIP)
docs/audits/      the docs-vs-code audit
STATUS.md         dated decision log and state
AGENTS.md         rules for the AI agent working in this repo
```
