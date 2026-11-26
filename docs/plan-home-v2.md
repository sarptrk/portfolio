# Plan: home page v2 (draft, 2026-11-26)

Status: **approved and built** (Sarp's yes and merge 2026-11-26; Sam card and /contact later made dark on his feedback). Revised 2026-11-26 after a fresh-eyes check (Sonnet worker), see the end. Sections marked DRAFT COPY need his OK before they ship (content rule: every claim traces to `/root/career/cv/cv-facts.md`).

## Why
Sarp likes palmdevs.me (2026-11-26): its first page tells you who, what, where and what to click next, and the home page carries work, about and contact as well. We take that idea, not the look. The look stays ours: graphite, one blue, project colours, the cable.

The real lesson from palmdevs: a visitor (a studio recruiter, Prof. Kuhn) knows in five seconds what Sarp does and where to click. Our hero today has three lines and no next step.

## What we take / what we leave
| From palmdevs | Ours |
|---|---|
| First screen = who + what + where + two buttons | Keep the 3D network; add two buttons and "Berlin · 14:32" (live local time) |
| "I do" cards | **Lanes**: three cards that unpack the approved headline "I build games, tools and AI agents." |
| "I've worked on" | Already have it: the cable map (ADR 0001) |
| Tech grid | **Toolkit**: text chips from CV v7 Skills, inside the about band (not its own section). No logo wall (colourful logos break the one-blue rule, ADR 0002) |
| "Let's talk" at the end | Contact at the end, dark (light band dropped 2026-11-26, Sarp preferred the dark /about design) |
| Leave out | Starfield/purple, cartoon avatar, bullet lists on project cards (detail lives on the project pages), a separate "X years" statement (the hero intro and the Work intro already say it) |

## Home, top to bottom
1. **Hero** (dark, network, approved copy unchanged) + two buttons: "See my work" (↓ #work, white fill) and "Get in touch" (outline). Never blue buttons. Small line "Berlin · 14:32": a tiny client component, time zone fixed to Europe/Berlin, updates once a minute, no seconds or blinking colon, tabular numbers; before JavaScript runs it shows just "Berlin". Hero polish (approved 2026-11-23): edge light on the cables, faint floor, stronger pulse.
2. **Lanes** (dark, three cards in a row; one column on phones). Each card: lane name, one line, chips with its projects in their tones. Clicking a chip scrolls to that project's stop (ids on the stops, with scroll margin). `data-scene-quiet` moves here: the network settles as you leave the hero, so nothing moves behind body text.
3. **Work = cable map** (built on `work-cable-map`). Gaps between cards tightened (36svh → ~26svh).
4. **About band** (light #f5f5f7): B&W portrait + the approved teaser + Toolkit chips + languages + "More about me". Folding the Toolkit in here saves a section that would restate the lanes.
5. **Contact** (light): approved contact copy, email button, GitHub, LinkedIn. `AboutTeaser` and `ContactBlock` get a light variant; `/contact` decides at build time (light too, for consistency, is the default).

Rhythm: dark hero → dark lanes → cable map (ends on the Sam card: dark, with a lit lavender edge and a live dot; the light version was too loud, Sarp 2026-11-26) → light about + contact. /contact as its own page is dark. Length: measure before and after (today 7,359 px at 1440); the goal is no longer than today.

## DRAFT COPY (needs Sarp's OK)
- Buttons: "See my work" · "Get in touch". Time line: "Berlin · 14:32".
- **Games**: "A Minecraft network, then Roblox games: plugins, game code, monetisation and live events." Projects: Origins (Java plugins), Auahi (lead dev, monetisation, live events), Santoro (owner).
- **Tools**: "Discord bots, a staff platform for a Roblox game, my family company's website. The newer ones built with AI under my direction." Projects: Origins, Santoro, Derimak. (Santoro ~30% by hand / ~70% Claude Code; Derimak mostly Sam: the project pages state the split.)
- **AI agents**: "Agents that do real work. Mine runs around the clock on my own server." Projects: Sam.
- **Toolkit** (from CV v7 Skills, trimmed): AI: LLM agents, multi-model workflows, local LLMs, automation · Development: TypeScript, JavaScript, Java, React, Next.js, Node.js, MongoDB, Docker, Linux · Games: Roblox Studio, Lua/Luau, game economy design, live events · Product: product ownership, roadmapping, Figma.
- Languages (in the about band): Turkish (native), English (C1), German (B1).
- Where it lives: new `src/content/home.ts` (buttons, time label, lanes, toolkit). Lanes list project slugs, never titles, so names come from `projects.ts`.

## Other pages
`/work/[slug]`, `/about` (Origin timeline stays plain, see GLOSSARY), `/contact`: unchanged. **New `/process`** (point 5 of the agreed list): moodboard, Sarp's dated decisions vs AI decisions, how the 3D and the cable work. Source: STATUS.md decisions + `docs/adr/`.

## Build order (each step: lint + build + browser at 1440 and 390, commit on the branch)
1. Remove the 3D code only the old chapters used (regroup/focus in `scroll-targets.ts`, `scene-motion.ts`, the dead in-work pulse branch in `agent-network.tsx`), keep `quiet`; fix the stale comments (`page.tsx` "steer it", "chapter").
2. Hero: buttons, Berlin time, polish.
3. Lanes. 4. Light about (+ toolkit) + contact. 5. Tighten the cable gaps, measure the page length.
6. Review the whole diff (reviewer subagent), then merge to `main` once Sarp says go (preview only; production needs his yes).
7. `/process`.

Target: steps 1–6 on the preview before mentoring 2 (2 Dec). `/process` and real screenshots by ~8 Dec. Submit 15 Dec.

## Who does what (model-routing)
- Plan: Sam (Opus). Fable (advisor route) is off on the Pro plan and testing it could cost money.
- Fresh-eyes check of this plan: one Sonnet worker (claims vs cv-facts, design holes).
- Build: Sam (Opus), one step at a time. The steps share `page.tsx`, `globals.css` and `src/content/`, so parallel builders would collide.
- Parallel side job during the build: a worker drafts the `/process` copy from STATUS.md and the ADRs; Sam reviews and wires it in.
- End: reviewer route on the full diff (GPT Terra if the Codex quota is back, ~8 Dec; otherwise Sonnet).

## Needs from Sarp
Yes/no on the plan · OK or edits on the draft copy · Santoro dashboard and Auahi game screenshots.

## Fresh-eyes check (2026-11-26, Sonnet worker; Sam verified each point against the files)
Fixed above: Games line overstated the Minecraft side (cv-facts: scripting, plugins, admin); Tools line dropped the human/AI split (cv-facts: Santoro ~30/70, Derimak mostly Sam); network motion would run behind the Lanes text; clock needs a client component and Berlin time zone; length was promised, not measured; no content file for the new copy; dark-only about/contact components; chip anchors; Java missing from the toolkit; /process point number; Toolkit as its own section restated the lanes. Glossary: the Origin timeline is already a line with nodes, not "plain".
