# Plan: home page v2 (draft, 2026-11-26)

Status: **proposed, waiting for Sarp's yes.** Sections marked DRAFT COPY need his OK before they ship (content rule: every claim traces to `/root/career/cv/cv-facts.md`).

## Why
Sarp likes palmdevs.me (2026-11-26): its first page tells you who, what, where and what to click next, and the home page carries work, about and contact as well. We take that idea, not the look. The look stays ours: graphite, one blue, project colours, the cable.

The real lesson from palmdevs: a visitor (a studio recruiter, Prof. Kuhn) knows in five seconds what Sarp does and where to click. Our hero today has three lines and no next step.

## What we take / what we leave
| From palmdevs | Ours |
|---|---|
| First screen = who + what + where + two buttons | Keep the 3D network; add two buttons and "Berlin · 14:32" (live local time) |
| "I do" cards | **Lanes**: three cards that unpack the approved headline "I build games, tools and AI agents." |
| "I've worked on" | Already have it: the cable map (ADR 0001) |
| Tech grid | **Toolkit**: four groups of text chips from CV v7 Skills. No logo wall (colourful logos break the one-blue rule, ADR 0002) |
| "Let's talk" at the end | Contact on a light band (point 4 of the agreed 1–5) |
| Leave out | Starfield/purple, cartoon avatar, bullet lists on project cards (detail lives on the project pages), a separate "X years" statement (the hero intro and the Work intro already say it) |

## Home, top to bottom
1. **Hero** (dark, network, approved copy unchanged) + two buttons: "See my work" (↓ #work, white fill) and "Get in touch" (outline). Never blue buttons. Small line: "Berlin · {local time}". Hero polish (approved 2026-11-23): edge light on the cables, faint floor, stronger pulse.
2. **Lanes** (dark, three cards in a row; one column on phones). Each card: lane name, one line, chips with its projects in their tones. Clicking a chip scrolls to that project's stop on the cable.
3. **Work = cable map** (built on `work-cable-map`). Gaps between cards tightened (36svh → ~26svh) so the page does not grow.
4. **Toolkit** (dark, compact, 4 columns → 2 on phones).
5. **About band** (light #f5f5f7): B&W portrait + the approved teaser + "More about me".
6. **Contact** (light): approved contact copy, email button, GitHub, LinkedIn.

Rhythm: dark hero → dark lanes → cable map (ends on the light Sam card) → dark toolkit → light about + contact. Length stays about where it is now (~7,000 px at 1440).

## DRAFT COPY (needs Sarp's OK)
- Buttons: "See my work" · "Get in touch". Time line: "Berlin · 14:32".
- **Games**: "Roblox games and a Minecraft network: code, economy and live events." Projects: Origins, Auahi, Santoro.
- **Tools**: "The software behind things: Discord bots, a staff platform for a Roblox game, my family company's website." Projects: Origins, Santoro, Derimak.
- **AI agents**: "Agents that do real work. Mine runs around the clock on my own server." Projects: Sam.
- **Toolkit** (from CV v7 Skills, trimmed): AI: LLM agents, multi-model workflows, local LLMs, automation · Development: TypeScript, React, Next.js, Node.js, MongoDB, Docker, Linux · Games: Roblox Studio, Lua/Luau, game economy design, live events · Product: product ownership, roadmapping, Figma.
- Languages (in the about band): Turkish (native), English (C1), German (B1).

## Other pages
`/work/[slug]`, `/about` (Origin timeline stays plain, see GLOSSARY), `/contact`: unchanged. **New `/process`** (point 6): moodboard, Sarp's dated decisions vs AI decisions, how the 3D and the cable work. Source: STATUS.md decisions + `docs/adr/`.

## Build order (each step: lint + build + browser at 1440 and 390, commit on the branch)
1. Remove the 3D code only the old chapters used (regroup/focus in `scroll-targets.ts`, `scene-motion.ts`), so every line is explainable.
2. Hero: buttons, Berlin time, polish.
3. Lanes. 4. Toolkit. 5. Light about + contact. 6. Tighten the cable gaps.
7. Review the whole diff (reviewer subagent), then merge to `main` (preview only; production needs Sarp's yes).
8. `/process`.

Target: steps 1–7 on the preview before mentoring 2 (2 Dec). `/process` and real screenshots by ~8 Dec. Submit 15 Dec.

## Who does what (model-routing)
- Plan: Sam (Opus). Fable (advisor route) is off on the Pro plan and testing it could cost money.
- Fresh-eyes check of this plan: one Sonnet worker (claims vs cv-facts, design holes).
- Build: Sam (Opus), one step at a time. The steps share `page.tsx`, `globals.css` and `src/content/`, so parallel builders would collide.
- Parallel side job during the build: a worker drafts the `/process` copy from STATUS.md and the ADRs; Sam reviews and wires it in.
- End: reviewer route on the full diff (GPT Terra if the Codex quota is back, ~8 Dec; otherwise Sonnet).

## Needs from Sarp
Yes/no on the plan · OK or edits on the draft copy · Santoro dashboard and Auahi game screenshots.
