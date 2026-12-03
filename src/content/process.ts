// Process page copy: how this site was made, for the course's process grade.
// Every claim traces to STATUS.md (Decisions, Log), README.md ("From moodboard to site",
// "Process", "What I decided, and what the AI did") or docs/adr/0001-0003.
// 2026-12-03: drafted by Sam from those sources; approved by Sarp 2026-12-03.
// 2026-12-03, Sarp's yes: fallback line corrected (reduced motion keeps the 3D, holding still; only no-WebGL gets the SVG).

import type { StaticImageData } from "next/image";
import processSketch from "./media/process-sketch.webp";
import processV1Work from "./media/process-v1-work.webp";
import processV2CableMap from "./media/process-v2-cable-map.webp";

// A picture on the timeline. caption = one line under it; alt describes it for screen readers.
export type ProcessShot = { src: StaticImageData; alt: string; caption: string };

export type ProcessTimelineEntry = {
  date: string;
  title: string;
  text: string;
  shot?: ProcessShot;
};

export const processPage = {
  label: "Process",
  heading: "How this site was made.",
  intro:
    "I built it with Sam, my own AI agent. I decided and reviewed; Sam implemented, wrote most of the code, ran the checks and drafted copy for me to approve. This page is the short version: the moodboard, the versions, who decided what, and how the 3D works.",

  moodboard: {
    heading: "Moodboard",
    adjectives: "alive · precise · cinematic",
    accentWord: "alive",
    adjectivesNote: "The three adjectives I set for the whole site.",
    lead: "17 cards: 11 reference sites, two photos (patch cables, fibre-optic light), type, colour, the hero idea and the page flow.",
    colourHeading: "Colour",
    colourText:
      "Graphite, with one accent: signal blue #3D8BFF. Blue means live: light in a cable, focus rings, one word per screen. Never a button or a big area.",
    swatches: [
      { name: "Graphite", value: "#0B0B0C" },
      { name: "Signal blue", value: "#3D8BFF" },
      { name: "Ink", value: "#F5F5F7" },
      { name: "Muted", value: "#A1A1A6" },
    ],
    typeHeading: "Type",
    typeText:
      "Geist for the voice, Geist Mono for labels and data. Both are self-hosted, so no font loads from Google Fonts or another server.",
    fonts: [
      { name: "Geist", note: "Sans for the voice", mono: false },
      { name: "Geist Mono", note: "Mono for labels and data", mono: true },
    ],
  },

  timeline: {
    heading: "From v1 to now",
    entries: [
      {
        date: "22 Nov",
        title: "Moodboard",
        text: "17 cards, three adjectives, one accent. Sam laid out the board; the adjectives and the hero idea are mine.",
      },
      {
        date: "22–23 Nov",
        title: "v1",
        text: "Every page, the 3D hero and the legal pages, checked at 1440 px and 390 px.",
        shot: {
          src: processV1Work,
          alt: "The v1 work section: the Sam project chapter, with text on the left and the 3D network on the right.",
          caption: "v1: one chapter per project, with the same 3D network behind each.",
        },
      },
      {
        date: "23 Nov",
        title: "My review",
        text: "I kept the dark look and one page per project. The work section showed the same network five times, everything was black, and the pages felt thin.",
      },
      {
        date: "23 Nov",
        title: "My sketch",
        text: "I drew the cable map: the About page's timeline merged with the project cards, joined by one cable. It replaced Sam's pinned-stage idea, which hid the progression from 2017 to now.",
        shot: {
          src: processSketch,
          alt: "Sketch of the work section: two project cards drawn as rounded shapes, each with a small node, joined by one long S-shaped cable.",
          caption: "My sketch of the work section, 23 November.",
        },
      },
      {
        date: "26 Nov",
        title: "v2",
        text: "My sketch became the cable map, with lanes and real screenshots. The 3D moved to the hero only.",
        shot: {
          src: processV2CableMap,
          alt: "The v2 work section: a Santoro project card on the left and its screenshot on the right, with the cable running down the page.",
          caption: "v2: the cable map, built from the sketch.",
        },
      },
      {
        date: "26 Nov",
        title: "v3",
        text: "Me first, then the projects. The home page became a trailer and the depth moved to the subpages; every project got a case study, and Minecraft became its own project.",
      },
      {
        date: "3 Dec",
        title: "Going public",
        text: "The course's guide to publishing, checked against the site. Impressum and privacy completed; live on a free Vercel address.",
      },
    ],
  },

  decisions: {
    heading: "Who decided what",
    sarpHeading: "I decided",
    sarp: [
      "Start from zero: dark mode, a tech-first positioning, Next.js, React, Tailwind, three.js and Vercel, with no backend (22 Nov).",
      "The hero: a living network of agents talking, with a server-room and patch-cable feel, and Apple-level restraint (22 Nov).",
      "Signal blue as the one accent, and the rule that it stays scarce: focus states and at most one word per screen, never a button or a big area (22 Nov).",
      "After v1: reject the repetitive 3D work section and sketch the cable map myself (23 Nov).",
      "Me before my projects on the home page, with the home page as a short trailer and the depth on the subpages (26 Nov).",
    ],
    samHeading: "Sam decided, and I approved or changed",
    sam: [
      "The motion rules: only one thing moves at a time, motion follows the scroll, no loops that ask for attention. I asked for this because I have ADHD.",
      "Materials and lighting: metal modules with glass tops, rubber cables, and studio light built from drei Lightformers with no HDR file.",
      "Performance: render on demand, a capped pixel ratio, fewer modules on phones.",
      "The portrait in black and white with the background removed. I left colour or black and white to Sam.",
    ],
    note: "Every design decision is logged with a date in the repo's STATUS.md; the bigger ones have their own short record in docs/adr/.",
  },

  network: {
    heading: "How the 3D works",
    intro:
      "The network is the site's signature, so it gets the first screen and nothing else. Below the hero, projects are shown with real screenshots and their own colours instead.",
    items: [
      {
        title: "Modules and cables",
        text: "Small rounded metal modules with a glass top and a status LED. The cables are dark rubber tubes that leave and enter through the modules' side ports, with plugs, and sag more the longer they are.",
      },
      {
        title: "Studio light",
        text: "The light comes from drei's Lightformers, so there is no HDR file to download. No post-processing: the pulse glow is a sprite and a small point light.",
      },
      {
        title: "Render on demand",
        text: "Frames are drawn only while something moves. Once you scroll past the hero, or switch tabs, it stops drawing completely. Pixel ratio is capped at 1.5, or 1.25 on phones.",
      },
      {
        title: "A still fallback",
        text: "Without WebGL, the same network is drawn as a still SVG from the same data. With reduced motion on, the 3D holds still.",
      },
      {
        title: "Fewer modules on phones",
        text: "Phones get three modules per cluster instead of four, and fewer cable segments.",
      },
    ],
  },
};
