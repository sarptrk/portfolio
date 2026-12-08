# Portfolio moodboard: sources

Sarp Türker · Digital Production (SRH Berlin, WiSe 2026/27) · moodboard v1 · built 2026-11-22

This repo keeps only this list. The board image (`board.png`) goes to Prof. Kuhn in the hand-in ZIP and is not published here, because 11 of its cards are screenshots of other people's sites. The files listed under "Files" live in Sarp's course folder.

**Adjectives:** alive · precise · cinematic

**Accent decision (2026-11-22):** Sarp chose **A, signal blue `#3D8BFF`**. B signal orange `#FF6B2C` and C phosphor green `#5CFF8A` stay on the colour card, dimmed, as "considered". Blue is the board's only accent (section and label marks); on the site it appears only as light on cables and in small labels, never as fills.

All captures were made on 2026-11-22. Website screenshots are the first screen at 1440×900 (headless Chromium, cookie/region banners closed with one click where present) and are used only as design references in a private course moodboard. Rights stay with the site owners. Where a WebGL site showed only a loader or "browser not supported" in headless Chromium, the page's own `og:image` (social preview) was used instead.

| # | Reference | URL | What we take | Source / licence | Capture method |
|---|---|---|---|---|---|
| 01 | Apple · MacBook Pro | https://www.apple.com/macbook-pro/ | Cinematic scroll storytelling on dark: huge type, the product is the hero. | © Apple. Reference only | screenshot (locale banner closed) |
| 02 | Linear | https://linear.app/ | Precise dark UI, a strict type hierarchy, gradients used sparingly. | © Linear. Reference only | screenshot |
| 03 | Vercel | https://vercel.com/ | Black/white precision and the Geist type system. | © Vercel. Reference only | screenshot |
| 04 | Raycast | https://www.raycast.com/ | Dark chrome with soft glow accents. | © Raycast. Reference only | screenshot |
| 05 | GitHub globe | https://github.com/ (live homepage) · image: https://github.blog/engineering/engineering-principles/how-we-built-the-github-globe/ | A globe with arcs: data you can watch travel. | © GitHub. Reference only | og:image of GitHub's "How we built the GitHub globe" post. The logged-out homepage was captured too, but its 2026 hero no longer shows the globe |
| 06 | teenage engineering | https://teenage.engineering/ | Hardware precision and technical labelling. | © teenage engineering. Reference only | screenshot |
| 07 | Nothing | https://nothing.tech/ | Dot-matrix technical type and transparency. | © Nothing Technology. Reference only | screenshot (region modal closed: "stay on United Kingdom") |
| 08 | igloo inc. | https://www.igloo.inc/ | A 3D world you scroll through, drawn as a wireframe network. | © Igloo Inc. Reference only | screenshot (after ~30 s of WebGL load) |
| 09 | Lusion | https://lusion.co/ | Physical 3D materials and studio craft. | © Lusion. Reference only | screenshot (after ~18 s of WebGL load) |
| 10 | Active Theory | https://activetheory.net/ | WebGL studio work, cinematic 3D. | © Active Theory. Reference only | og:image (headless got the "browser not supported" page) |
| 11 | Bruno Simon | https://bruno-simon.com/ | A portfolio you play like a game: the games DNA. | © Bruno Simon. Reference only | og:image (headless only showed the loading ring) |
| 12 | Patch cables, server rack | https://unsplash.com/photos/fiber-optic-cables-in-network-switch-eVWWr6nmDf8 | Real cables, real connectors: the material of the hero. | Photo by Kirill Sh on Unsplash, Unsplash License (free) | download, images.unsplash.com, 1600 px |
| 13 | Fibre-optic strands | https://unsplash.com/photos/white-and-blue-light-on-dark-room-JyRTi3LoQnc | Light travelling inside a line: the pulse. | Photo by Denny Müller on Unsplash, Unsplash License (free) | download, images.unsplash.com, 1600 px |
| 14 | Type: Geist + Geist Mono | https://github.com/vercel/geist-font (release v1.9.2) | One sans for voice, one mono for labels and data. | SIL Open Font License 1.1, self-hosted woff2 (`assets/fonts/`, OFL.txt included) | own render |
| 15 | Colour: graphite + signal blue | n/a | Graphite `#0B0B0C` / `#141416` / `#1D1D20`, text `#F5F5F7` / `#A1A1A6`; chosen accent A `#3D8BFF` (B `#FF6B2C`, C `#5CFF8A` considered) | own work | own render (SVG cables + glow) |
| 16 | Concept: hero network of agents | n/a | Glass-and-metal modules, patch cables with sag, light pulses when agents talk, scroll regroups into one cluster per project; one motion at a time. | own work (text only, no AI image) | own render |
| 17 | Layout: page flow | n/a | Hero network → 5 project clusters → about/origin timeline → contact. | own work | own render (HTML/CSS wireframe) |

Photographer names for 12 and 13 come from Unsplash's download file names (`kirill-sh-eVWWr6nmDf8-unsplash`, `denny-muller-JyRTi3LoQnc-unsplash`); Unsplash's photo pages blocked automated reading. Check the names once on the photo pages before the README cites them.

## Files
- `board.png`: full board, 3200 px wide (rendered from `board.html`)
- `cards/NN-name.png`: 17 single cards, 1200 px wide, for bulk upload to Miro (rendered from `cards.html`)
- `board.html` / `cards.html`: sources. The adjectives sit in a marked block near the top of `board.html`. Fonts and images are local (`assets/`)
- `miro-pack.zip`: board.png + cards/
