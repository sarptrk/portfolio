# Claims vs built: portfolio audit, 2026-12-07

Read-only audit of `/root/projects/portfolio` before the Digital Production presentation on 16 Dec 2026.
Documents read: `AGENTS.md`, `STATUS.md`, `README.md`, `GLOSSARY.md`, `package.json`, `docs/plan-home-v2.md`, `docs/adr/0001`, `docs/adr/0002`, `docs/adr/0003`.
Code read: every text source file under `src/` (routes, components, content, network, globals, lib) plus `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`.
Nothing was edited, installed, built or committed. The only write of this audit is this file. `git status` was read-only and showed `main` with a pre-existing uncommitted change to `README.md`; no other working-tree changes.

Labels: **CLAIMED-NOT-BUILT**, **BUILT-NOT-DOCUMENTED**, **DOC-CONTRADICTION**, **DEAD-CODE**.
Severity is for a 16 Dec presentation: **high** = a visitor or the professor can see the mismatch in the demo or the graded README, **med** = a doc or feature the presentation may rely on, **low** = internal tidiness.

---

## CLAIMED-NOT-BUILT

### 1. The contact form's Web3Forms switch does not exist · med
- Claim: `STATUS.md:144` says the `/contact` form is in mailto mode "setting `contactForm.accessKey` (Web3Forms, needs Sarp to sign up) switches it to real delivery and adds the 'Contact form' privacy section."
- Code: `src/content/contact.ts:25-34` (`contactForm`) has `to`, `subject`, `label`, `name`, `email`, `message`, `send`, `mailtoNote` and no `accessKey`. `src/components/contact-form.tsx:12-18` (`onSubmit`) only builds a `mailto:` URL. There is no Web3Forms call anywhere under `src/`.
- Cross-check: `STATUS.md:143` (Log, same file) says "Web3Forms path removed so there is less code to explain", and commit `c281fe2` is titled "Contact form: mailto only ... drop the unused Web3Forms path".
- Assessment: the feature was deliberately dropped; the State paragraph was never updated. Remove the sentence or mark it removed.

### 2. The README ships a TODO instead of the moodboard link · med
- Claim: `README.md:6` says "Moodboard: [TODO: Miro link]. The board itself is 17 cards in `digital-production/moodboard/` (`board.png`, `cards/`, `sources.md`)."
- Reality: no link is provided; the text still contains the literal `[TODO: Miro link]`. The README is a graded deliverable (`STATUS.md:15`: "The README is graded").
- Assessment: either add the Miro link or drop the TODO and point to the board folder. This is the first thing a reader sees in the file.

---

## BUILT-NOT-DOCUMENTED

### 3. The contact form on /contact · med
- Built: `src/app/contact/page.tsx:22` renders `<ContactForm />`; `src/components/contact-form.tsx` implements name, email, message and a mailto submit; copy in `src/content/contact.ts:25-34`.
- Docs: `README.md:40` describes `/contact` as only "Email, GitHub, LinkedIn", and the feature list (`README.md:45-54`) never mentions the form. `STATUS.md:143-144` mentions it, but the graded README does not.
- Assessment: it is a visible, demo-able feature on the 16th; the README should describe it (and say it is mailto-only, which the privacy notice already does at `src/content/legal.ts:57-58`).

### 4. The cluster-map header on every project page · low
- Built: `src/app/work/[slug]/page.tsx:65` renders `<ClusterMark active={index} className="mt-12 h-14 w-full max-w-[26rem]" />` above the case study.
- Docs: `README.md:38` lists what a project page has (case study, role, period, stack, who-did-what, screenshot, gallery, links, pager) and omits this map; `GLOSSARY.md` has no entry for it.
- Assessment: small, but it is a visual element a viewer may ask about.

### 5. The `prefers-reduced-transparency` nav fallback · low
- Built: `src/app/globals.css:185-191` turns the frosted nav solid and removes `backdrop-filter` when the OS asks for reduced transparency.
- Docs: not mentioned in `README.md`, `STATUS.md`, `AGENTS.md` or `docs/adr/`. (`README.md:54` only mentions keyboard focus.)

### 6. Minecraft's project tone is missing from the glossary · low
- Built: `src/content/projects.ts:109` gives the Minecraft project `tone: "#a8b85c"`, used for its card/node (`src/components/home/cable-map.tsx:240`, `:251`).
- Docs: `GLOSSARY.md:42` lists "Origins amber, Auahi green, Santoro tomato, Derimak tan, Sam lavender #a394f0" and omits Minecraft's olive. (`README.md:48` does list six colour words: "amber, olive, green, tomato, tan, lavender".)

---

## DOC-CONTRADICTION

### 7. STATUS says there is no production deploy and no domain, but the site is live · med
- Contradiction: `STATUS.md:34` says "Vercel project `portfolio` ... previews only ... No production deploy. No domain."
- Reality: `STATUS.md:142` (Log, 2026-12-03) says Sarp said "go" for production and "`main` now deploys to https://sarpturker.vercel.app"; `src/content/site.ts:12` sets `url: "https://sarpturker.vercel.app"`; `README.md:5` lists the same URL as live.
- Assessment: the State section is what the RESUME PROTOCOL (`STATUS.md:5-8`) tells an agent to trust first; a stale "no deploy" line invites a wrong action.

### 8. STATUS says the Impressum address is still a placeholder · med
- Contradiction: `STATUS.md:33` says "Impressum/privacy postal address is a visible placeholder."
- Reality: `src/content/legal.ts:31-34` contains the real address "Sarp Türker / Köpenicker Str. 43 / 10179 Berlin / Germany" (also `:63-65` for privacy), and `STATUS.md:88` records Sarp giving it on 2026-12-03.
- Assessment: update the State line; a placeholder in the legal page would be a real problem, but it no longer exists.

### 8b. The Santoro/Auahi order contradicts "oldest first" · med
- Claim: `src/content/projects.ts:5` says "Order = the order things happened (oldest first), so the cable on the home page tells the story from 2017 to now"; `GLOSSARY.md:30` says the cable map connects projects "in the order they happened".
- Data: `src/content/projects.ts:121` dates Auahi "Jan – Aug 2025", while `src/content/projects.ts:151` dates Santoro "2024 – 2026"; Santoro appears after Auahi in the array (`src/content/projects.ts:51-277`).
- Assessment: Santoro started in 2024, before Auahi was bought, so the array is not strictly chronological by start date. The cable map prints `period · role` on each card (`src/components/home/cable-map.tsx:256`), so a viewer can see it. Either reorder (Santoro before Auahi) or reword the claim (e.g. "roughly the order, by main chapter").

### 9. STATUS still says the nicer Vercel alias needs Sarp's OK · low
- Contradiction: `STATUS.md:89` calls `sarpturker.vercel.app` a "proposed nicer free alias ... (needs his OK)".
- Reality: `src/content/site.ts:12`, `README.md:5` and `STATUS.md:142` already use it as the production address.

### 10. STATUS still says five project pages · low
- Contradiction: `STATUS.md:21` describes v1 as "`/work/[slug]` ×5 (static via generateStaticParams)".
- Reality: `src/content/projects.ts:51-277` holds Origins, Minecraft network, Auahi, Santoro, Derimak and Sam, and `src/app/work/[slug]/page.tsx:13-15` generates one page per entry. (`STATUS.md:30` itself adds "Six projects".)

### 11. STATUS keeps two different home-page orders · low
- Contradiction: `STATUS.md:23` says home v2 is "hero (buttons + Berlin time) → Lanes → cable map → light band (about + toolkit + languages + contact)".
- Reality: `STATUS.md:28` says the order changed on 2026-11-26 to "hero → About ... → Lanes → cable map → Contact", which matches `src/app/page.tsx:20-23` (HeroSection, AboutTeaser, LanesSection, WorkSection, contact section).

### 12. STATUS's home-page height measurements disagree with each other · low
- `STATUS.md:28`: "Home 7,350 px at 1440, 9,612 at 390".
- `STATUS.md:29`: "Home 6,267 px at 1440, 7,515 at 390".
- `STATUS.md:103`: "Home height at 1440: 7,359 px before -> 7,315 px after" and "390: 8,214 -> 9,432 px (9,449 px after ...)".
- Assessment: these are dated historical values, but they sit undated in the current State/Next-steps text, so nobody can tell which one is current.

### 13. README's reduced-motion wording contradicts /process · low
- Contradiction: `README.md:58` says reduced motion means "the 3D shows a still picture".
- Reality: `src/content/process.ts:146-147` says "Without WebGL, the same network is drawn as a still SVG from the same data. With reduced motion on, the 3D holds still."; `src/components/network/network-stage.tsx:85-99` still mounts the 3D canvas under reduced motion and only skips it when `supportsWebGL` is false; `STATUS.md:138` records that this wording was corrected with Sarp's yes.
- Assessment: the README kept the older phrasing. Say "the 3D holds still" so the two pages agree.

### 14. The v2 plan still puts `data-scene-quiet` on Lanes · low
- Contradiction: `docs/plan-home-v2.md:22` says "`data-scene-quiet` moves here [Lanes]".
- Reality: `src/components/home/about-teaser.tsx:14` carries `data-scene-quiet`, and `STATUS.md:22` says it "was the Lanes section until 2026-11-26".

### 15. The v2 plan still describes a light about + contact band · low
- Contradiction: `docs/plan-home-v2.md:24-25` specifies a light `#f5f5f7` about band and a light contact section.
- Reality: `src/components/home/about-teaser.tsx:16` fades to graphite, `src/app/contact/page.tsx:13-14` comments "Dark like the rest of the site", and `STATUS.md:28` says the light band and its tokens are gone. The plan's header (`docs/plan-home-v2.md:3`) acknowledges later dark changes, but the body reads as the current spec.

### 16. GLOSSARY says the hero network "appears only there" · low
- Contradiction: `GLOSSARY.md:25-27` says the hero network "appears only there".
- Reality: `src/app/page.tsx:15-17` mounts `NetworkStage` as a fixed full-page layer behind every home section; `docs/adr/0003-3d-only-in-the-hero.md:3` itself says below the hero it "settles, dims and is covered" rather than unmounts. Visually it reads as hero-only, but the wording is stronger than the code.

---

## DEAD-CODE

### 17. `--color-line` is defined and never used · low
- `src/app/globals.css:14` defines `--color-line: #2a2a2e;`.
- A search across `src/` for `border-line`, `bg-line`, `text-line`, `fill-line` and `stroke-line` finds no use (only the definition itself). Every other `--color-*` token is used.

### 18. The legal placeholder branch is unreachable with current content · low
- `src/components/legal-page.tsx:46-52` renders a dashed placeholder box for `{ placeholder }` paragraphs, typed at `src/content/legal.ts:15-16`.
- Every paragraph in `src/content/legal.ts` is now a plain string (the address was filled on 2026-12-03), so nothing triggers that branch. Keep it if placeholders may return; otherwise it is untested code in a graded walkthrough.

---

## Spot-checked claims that hold

- CV download without a phone number: `public/sarp-turker-cv.pdf` exists, and its text layer contains no phone label and no long digit run; `src/content/about.ts:26-29` links it.
- One page per project, generated statically for Origins, Minecraft network, Auahi, Santoro, Derimak and Sam: `src/app/work/[slug]/page.tsx:13-15`.
- Previous/next wraps around: `src/app/work/[slug]/page.tsx:45-47` uses modulo over the project list; rendered by `src/components/project-pager.tsx`.
- Cable map draws with scroll, lights each stop in its tone, and is fully drawn under reduced motion: `src/components/home/cable-map.tsx:129-138`, `:165-174`.
- The 3D layer is client-only, lazy-loaded, has an SVG fallback from the same data, and stops drawing when quiet: `src/components/network/network-stage.tsx:18`, `src/components/network/network-fallback.tsx:15-16`, `src/components/network/agent-network.tsx:210-211`.
- Sky-blue stays scarce: `src/lib/accent.ts:4` defines the one accent, `docs/adr/0002-blue-is-the-signal.md:3` states the rule, and the cable map uses it only for the travelling tip (`src/components/home/cable-map.tsx:214-217`).

---

## Top 5 fixes before 16 Dec

1. **README first screen:** replace `[TODO: Miro link]` (`README.md:6`) and add the `/contact` form to the route table (`README.md:40`) and the feature list (`README.md:45-54`).
2. **STATUS truth pass:** delete or update the "No production deploy. No domain." line (`STATUS.md:34`), the Web3Forms/`accessKey` sentence (`STATUS.md:144`), the placeholder-address line (`STATUS.md:33`) and the alias "needs his OK" line (`STATUS.md:89`).
3. **Cable-map chronology:** either move Santoro before Auahi in `src/content/projects.ts` or soften the "oldest first / order they happened" claim (`src/content/projects.ts:5`, `GLOSSARY.md:30`); the periods print on the cards.
4. **Reduced-motion wording:** make `README.md:58` match `src/content/process.ts:146-147` ("the 3D holds still"; the SVG is only the no-WebGL case).
5. **Small cleanup:** add Minecraft's olive tone to `GLOSSARY.md:42`, remove the unused `--color-line` token (`src/app/globals.css:14`), and mark `docs/plan-home-v2.md`'s stale lines (`:22`, `:24-25`) as superseded.
