# Sarp Türker · portfolio

**I build games, tools and AI agents.** This is my portfolio site: who I am, six projects from 2017 to now, and how to reach me.

- Live: https://sarpturker.vercel.app
- Moodboard: [TODO: Miro link]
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
| `/contact` | Email, GitHub, LinkedIn |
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
- Keyboard: skip link, visible focus rings on everything you can click

**Works for everyone**
- **Phone:** own layout at 390 px. The network moves to the top with fewer modules; the cable runs down the left edge
- **Reduced motion** (system setting): the 3D shows a still picture, the cable is drawn in full, nothing animates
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
4. **My sketch** (23 Nov): I drew the cable map on paper: the about-page timeline merged with the project cards, joined by one cable.
   ![My sketch of the cable map](docs/process/2026-11-23-sarp-sketch-work-cable-map.png)
5. **v2** (26 Nov): the cable map, the lanes, real screenshots. The 3D now lives only in the hero.
6. **v3** (26 Nov): me first, then the projects; the home page became a trailer and the depth moved to the subpages. Every project got a case study; Minecraft became its own project; projects without shareable screenshots got pictures drawn for them.
7. **Going public** (3 Dec): the course's guide to publishing read and checked against the site; Impressum and privacy completed; live on a free Vercel address.

Every design decision is logged with a date in `STATUS.md`; the bigger ones have their own short record in `docs/adr/`.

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

I built this site in November and December 2026 with my AI agent Sam (Hermes Agent by Nous Research, running Anthropic's Claude Opus and Sonnet models; some code by DeepSeek models under Sam's review), plus code reviews by an OpenAI GPT model through Codex and by DeepSeek. AI wrote most of the code and drafted the interface copy, the moodboard layout and this README's first draft. I made the concept, the design decisions listed above, the layout of the work section (my sketch) and approved every text. I reviewed and tested every change on desktop and phone, and I can explain the code [TODO: true once the walkthrough is done]. All facts about me come from my CV notes.

## Legal and credits

- Impressum and privacy policy: `/impressum`, `/privacy` (footer of every page).
- Fonts: Geist and Geist Mono by Vercel, SIL Open Font License 1.1, self-hosted.
- Images: my own portrait; screenshots of my own projects (Derimak, my family's company, cropped so no company phone or email shows; Santoro, my own platform, run locally on its demo data); diagrams and charts drawn for this site. Moodboard references are used only on the private moodboard.
- Code libraries: Next.js, React, three.js, @react-three/fiber, drei (MIT licence).

## Repo map

```
src/app/          routes (one folder per page)
src/components/   UI; network/ = the 3D hero, home/ = home sections
src/content/      every word on the site, plus project images
docs/adr/         short records of the big design decisions
docs/process/     my sketch and process material
STATUS.md         dated decision log and state
AGENTS.md         rules for the AI agent working in this repo
```
