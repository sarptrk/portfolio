// Project copy. Every claim traces to /root/career/cv/cv-facts.md
// (details and sources: /root/career/cv/project-dossier.md).
// APPROVED by Sarp 2026-11-22. Santoro corrected 2026-11-23 from his own answer (30% hand-written, 70% Claude Code under his direction).
// Change wording only with his OK. 2026-11-26: Origins dated by year instead of age (his note: "since 13" read unprofessional).
// Order = by when each project ended (oldest first), so the cable tells the story from 2017 to now; Santoro (2024 – 2026) sits after Auahi (2025) because it ran longer.
// 2026-11-26 (Sarp chose "B": the home page is the trailer, the project page the depth): the card shows tagline + outcome,
// the project page shows the case study (or the summary until a project has one). Outcomes and case studies were
// drafted from the approved summaries, cv-facts and project-dossier.md.
// 2026-11-26 (Sarp: "do it for the others and add more projects, Minecraft etc."): Origins split into the Discord bots
// and its own Minecraft project; every project now has a case study and a picture. The pictures for Minecraft, Auahi
// and Sam are diagrams/charts drawn for the site (no screenshots of chats, people or private servers).
// APPROVED 2026-12-03: Sarp read the case studies and said they are okay.

import type { StaticImageData } from "next/image";
import auahiMembers from "./media/auahi-members.webp";
import derimakBefore from "./media/derimak-before.webp";
import derimakHome from "./media/derimak-home.webp";
import minecraftNetwork from "./media/minecraft-network.webp";
import originsBot from "./media/origins-bot-2017.webp";
import santoroDashboard from "./media/santoro-dashboard.webp";
import santoroHome from "./media/santoro-home.webp";
import santoroLeaderboard from "./media/santoro-leaderboard.webp";
import santoroPromotions from "./media/santoro-promotions.webp";
import samBakeoff from "./media/sam-bakeoff.webp";
import samDiagram from "./media/sam-diagram.webp";

// A picture of the work. caption = one line under it on the project page.
export type Shot = { src: StaticImageData; alt: string; caption?: string };

// The project page's story in three steps: where things stood, what Sarp built, what came out of it.
export type CaseStudy = { context: string; built: string[]; result: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string; // one line on the project card
  role: string;
  period: string;
  outcome: string; // one line on the card: what came out of it
  summary: string; // the short story: the project page shows it until the project has a caseStudy
  caseStudy?: CaseStudy; // the full story on the project page
  stack: string[];
  whoDidWhat?: string; // honest split between Sarp and his AI agent, where it matters
  tone: string; // the project's own colour on the home page: muted, readable on graphite, never the blue accent
  visual?: Shot; // a real screenshot; without one the card shows the project's cluster drawing
  gallery?: Shot[]; // more screens, shown under the text on the project page
  links?: { label: string; href: string }[]; // public places to see the work
  current?: boolean; // the project running right now (Sam): its card gets a lit edge and a live dot in its colour
};

export const projects: Project[] = [
  {
    slug: "origins",
    title: "Origins",
    tagline: "Where it started: my first Discord bots, in 2017.",
    role: "Self-taught developer",
    period: "2017 – 2019",
    outcome: "Taught myself JavaScript. The first bot, from 2017, is still on my GitHub.",
    summary:
      "I taught myself JavaScript by writing Discord bots, and the first ones from 2017 are still on my GitHub: a 28-line bot from December 2017, a bigger one from January 2018, and a private test repo with 153 commits.",
    // Sources: cv-facts (GitHub sarptrk, git shortlog per repo, checked 2026-11-22) and project-dossier.md.
    // Left out on purpose: noxt-bot (2023, its package author is someone else) and repos that aren't his code.
    caseStudy: {
      context:
        "I taught myself to code by writing bots for Discord. JavaScript and discord.js were the tools, and GitHub was where the code went, even when it was tiny.",
      built: [
        "A 28-line discord.js bot from December 2017 that answers ping with pong. 19 commits, all mine.",
        "Dybel-Bot in January 2018, a bigger bot built on the Guidebot starter project.",
        "A private test repo where I tried things out: 153 commits between October 2017 and May 2021.",
      ],
      result:
        "That's where I learned JavaScript and git. The 2017 bot is still public and unchanged. In 2019 the same curiosity moved on to a Minecraft network.",
    },
    stack: ["JavaScript", "Node.js", "discord.js", "Git"],
    tone: "#e0a24a",
    // DRAFT 2026-11-26 (visual, caption, link): the real repo, public, checked 2026-11-26.
    visual: {
      src: originsBot,
      alt: "basic-bot.js on GitHub: a 28-line discord.js bot that answers ping with pong, committed by sarptrk in December 2017.",
      caption: "My first public bot, December 2017. The bot's code hasn't changed since.",
    },
    links: [{ label: "The 2017 bot on GitHub", href: "https://github.com/sarptrk/Basic-discord.js-Bot" }],
  },
  {
    // Sources: cv-facts (Minecraft line, Sarp chat 2026-11-22). Not published on purpose: the server's name (Sarp's wish),
    // the Discord size (his "about 5k, I think" is unverified) and the player peak.
    slug: "minecraft",
    title: "Minecraft network",
    tagline: "A lobby and several game servers behind one proxy.",
    role: "Staff, later co-owner",
    period: "2019 – 2022",
    outcome: "Joined as staff, left as co-owner.",
    summary:
      "From 2019 to 2022 I worked on a Minecraft network: a BungeeCord proxy that linked a lobby to separate game servers, custom Java plugins, and a builder team making the maps. I joined as staff, was promoted to co-owner, and left in 2022 when the project stalled and budget problems hit around COVID.",
    caseStudy: {
      context:
        "A Minecraft network puts several servers behind one address: players join once, land in a lobby and move on to different games. From 2019 to 2022 I was part of the team behind one.",
      built: [
        "A BungeeCord proxy in front of everything. It sends every player to the lobby first and moves them between servers.",
        "A lobby plus separate game servers, so each game runs on its own.",
        "Custom Java plugins, plus the scripting and admin work that kept the servers running.",
        "Maps from our own builder team, running on those servers.",
      ],
      result:
        "I joined as staff and was promoted to co-owner. In 2022 the project stalled and the budget dried up around COVID, so I left.",
    },
    whoDidWhat: "A team. Builders made the maps; I worked on the scripting, the plugins and running the servers.",
    stack: ["Java", "BungeeCord", "Minecraft plugins"],
    tone: "#a8b85c",
    visual: {
      src: minecraftNetwork,
      alt: "Diagram: players join one address and reach a BungeeCord proxy, which sends them to a lobby or to separate game servers, each with custom Java plugins. A Discord community sits next to the players.",
      caption: "How the network was wired, drawn for this page.",
    },
  },
  {
    slug: "auahi",
    title: "Auahi",
    tagline: "We bought a Roblox game, revamped it and sold it.",
    role: "Co-owner & lead developer",
    period: "Jan – Aug 2025",
    outcome: "Bought at about 25,000 members, sold at over 27,000.",
    summary:
      "Auahi is a café roleplay game on Roblox. In early 2025 a partner and I bought it when its community had about 25,000 members. I took the development side and my partner ran the community. We rebuilt the game in stages through spring 2025 and got it active again, then sold it to an investor in August 2025, when the group had passed 27,000 members.",
    // Sources: cv-facts (Auahi: Sarp chat 2026-11-22, CV v1 features, Wayback member counts, Roblox API dates).
    caseStudy: {
      context:
        "Auahi is a rainforest-café roleplay game on Roblox, made in 2023. By late 2024 its group had about 25,000 members, but the game needed work. In January 2025 a partner and I bought it.",
      built: [
        "A revamp in stages: new places went up between January and June 2025.",
        "Discord integration and in-game events to get the community active again.",
        "Monetisation through game passes and developer products.",
      ],
      result:
        "In August 2025 we sold Auahi to an investor. The group had passed 27,000 members, up from about 25,000 when we bought it.",
    },
    whoDidWhat: "Two owners. I did the development and the code; my partner ran the community and the social side.",
    stack: ["Roblox Studio", "Luau"],
    tone: "#66b48a",
    visual: {
      src: auahiMembers,
      alt: "Line chart of Auahi's Roblox group members: 288 in May 2023, 25,415 in November 2024 before we bought it, 27,297 in August 2025 when we sold it, 26,178 in November 2026.",
      caption: "Group members from public snapshots of the group page. The shaded months are ours.",
    },
  },
  {
    slug: "santoro",
    title: "Santoro",
    tagline: "A Roblox restaurant game and the staff platform I built for it.",
    role: "Owner & full-stack developer",
    period: "2024 – 2026",
    outcome: "A 29-page staff platform with its own backend, 175 commits in five weeks.",
    summary:
      "Santoro is a pizza-restaurant roleplay group on Roblox that I started in August 2024 with a team of four. We paused it while we ran Auahi and restarted it after that sale. For the relaunch I was the only developer on its staff platform, 175 commits across two repos: a Next.js dashboard with 29 pages for sessions, applications, promotions, bans and analytics, and an Express and MongoDB backend with 47 data models and 20 background workers that syncs with the live game through Roblox's APIs. About a third of the code I wrote by hand; for the rest I directed Claude Code step by step.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "three.js", "Express", "MongoDB", "BullMQ", "Socket.IO", "Roblox Open Cloud", "Docker"],
    // Sources: cv-facts (Santoro, chat 2026-11-22/23) and project-dossier.md (Santoro facts 1-5: routes, models, workers).
    // Not claimed on purpose: player or staff numbers (unknown, the public group is small) and real-world usage.
    caseStudy: {
      context:
        "A roleplay group like Santoro runs on its staff: people apply, host and work sessions, earn promotions, take time off, and sometimes get banned. We started Santoro in August 2024 with a team of four and paused it while we ran Auahi. For the relaunch after the Auahi sale, I wanted one place where all of that runs, connected to the live game.",
      built: [
        "A Next.js dashboard with 29 pages: sessions, applications, promotions and rank progression, a leaderboard, bans, time off, documents, announcements and analytics.",
        "An Express and MongoDB backend with 47 data models and 20 background workers. They sync the group's members from Roblox, plan recurring sessions, count streaks and flag inactive staff.",
        "Sign-in with Roblox, live updates over Socket.IO and push notifications.",
        "A public landing page with a 3D pizza in three.js.",
      ],
      result:
        "Dashboard, backend, database and the connection to the live game all worked end to end. 175 commits across two repos between December 2025 and January 2026, with no other developers on the platform.",
    },
    whoDidWhat: "No other developers. I designed the platform, wrote about 30% of the code myself and directed Claude Code for the rest: I set the plan and the rules, and it never worked on its own.",
    tone: "#e8705a",
    // DRAFT 2026-11-26 (screens + captions): screens from a local run of Sarp's dashboard repo on its built-in
    // demo data (staff names swapped for made-up ones). The repo is private, so there is no link.
    visual: {
      src: santoroDashboard,
      alt: "The Santoro staff dashboard: total staff, active sessions, active bans and weekly playtime, above an activity heatmap by day and hour.",
      caption: "The staff dashboard, run locally with demo data. Names and numbers are made up.",
    },
    gallery: [
      {
        src: santoroLeaderboard,
        alt: "The leaderboard: staff ranked by minutes played, sessions and warnings, with filters, sorting and an export button.",
        caption: "Leaderboard: staff ranked by minutes, sessions and warnings.",
      },
      {
        src: santoroPromotions,
        alt: "Promotions: candidates for the next rank, each with a score and a progress bar towards its requirements.",
        caption: "Promotions: who is close to the next rank, and how close.",
      },
      {
        src: santoroHome,
        alt: "The public Santoro home page: \"Your Culinary Career Starts Here.\", a 3D pizza, and buttons to start a career or join the community.",
        caption: "The public landing page, with a 3D pizza in three.js.",
      },
    ],
  },
  {
    slug: "derimak",
    title: "Derimak",
    tagline: "Bringing my family company's website back up to date.",
    role: "Project lead",
    period: "2026",
    outcome: "From WordPress 4.5 on PHP 7.2 to WordPress 7.1 on PHP 8.3, with a new theme live.",
    summary:
      "Derimak sells materials and accessories for bag and wallet making. Its website was stuck on WordPress 4.5 and PHP 7.2, both years out of support. We started with an audit: a full backup of the database and 3,581 product images, a staging copy, and a file check that found a dormant admin-creation script, which I deleted. Then the live site moved to WordPress 7.1 on PHP 8.3, and in November 2026 a new custom theme and an SEO update went live.",
    // Sources: cv-facts (Derimak line) and projects/derimak-website/STATUS.md.
    caseStudy: {
      context:
        "Derimak is my family's company. It sells materials and accessories for making bags and wallets: 449 products in 14 categories. Its website still ran on WordPress 4.5 and PHP 7.2, both years out of support.",
      built: [
        "An audit first: a full backup of the database and all 3,581 product images, and staging copies to test on.",
        "A file check that found a dormant admin-creation script. I deleted it; there was no sign it had been used.",
        "The upgrade of the live site on 13 November 2026, to WordPress 7.1 on PHP 8.3.",
        "A new custom theme and an SEO update, live since 21 November 2026.",
      ],
      result:
        "The live site runs on current, supported versions again, with its new theme and the SEO update in place.",
    },
    stack: ["WordPress", "PHP 8.3", "MySQL", "Custom theme", "SEO"],
    whoDidWhat: "I made the decisions and approved every change to the live site. My AI agent Sam did most of the implementation.",
    tone: "#c4946a",
    visual: {
      src: derimakHome,
      alt: "The Derimak homepage with the new theme: a product-code search, the newest products and the 14 categories.",
      caption: "After: the new theme, live since November 2026.",
    },
    gallery: [
      {
        src: derimakBefore,
        alt: "The old Derimak homepage: a grey theme with a product list and a category sidebar, on WordPress 4.5.",
        caption: "Before: the old theme, captured during the audit.",
      },
    ],
    links: [{ label: "derimak.com.tr", href: "https://derimak.com.tr" }],
  },
  {
    slug: "sam",
    title: "Sam",
    tagline: "My own AI agent, running around the clock on my server.",
    role: "Architect & operator",
    period: "2026 – now",
    outcome: "Self-hosted memory that got 10 of 10 recall questions right, with no wrong facts.",
    summary:
      "Sam is a self-hosted AI agent built on Hermes Agent, an open-source framework by Nous Research. I designed how it works: which model does which job, what it remembers, and what it may do without asking me. It runs more than 20 scheduled jobs, keeps long-term memory in a self-hosted Honcho database, talks through local voice models and hands heavy tasks to subagents. Before moving its memory off the cloud, I tested four setups on the same 100 real messages. The self-hosted one answered all 10 recall questions correctly, with no wrong facts.",
    stack: ["Hermes Agent", "Python", "Linux", "Honcho", "Claude", "Gemini", "Piper TTS", "faster-whisper", "Tailscale"],
    // Sources: cv-facts (AI line: Hermes, subagents, cron jobs, Honcho, voice, bake-off) and the bake-off report
    // (resources/memory-bakeoff-report-2026-11-14.md). Nothing from chats, names or the server's address.
    caseStudy: {
      context:
        "I wanted one AI I talk to every day, that remembers what matters and runs on my own server instead of inside someone else's app. Sam is that: built on Hermes Agent, an open-source framework by Nous Research, which I set up and run.",
      built: [
        "One main agent that hands bigger jobs to subagents, each on the model that fits the job, with fallbacks when a provider fails.",
        "More than 20 scheduled jobs: briefings, backups, watchdogs and a security watch.",
        "Long-term memory in a self-hosted Honcho database on the same server.",
        "Local voice: Piper speaks English, Turkish and German, and faster-whisper turns voice notes into text.",
        "Rules per project: every folder has an AGENTS.md and a STATUS.md that say what Sam may do there without asking me.",
      ],
      result:
        "Before moving Sam's memory off the cloud, I tested four setups on the same 100 real messages and 10 recall questions. The self-hosted one got all 10 right, kept all 28 key facts and stored no wrong ones, for about two cents per run.",
    },
    whoDidWhat: "I decide, set the rules and review. Sam and its subagents write most of the code and run the tests.",
    tone: "#a394f0",
    current: true,
    visual: {
      src: samDiagram,
      alt: "Diagram: Sam in the middle, reached through the desktop app, iMessage, Discord and voice notes, and connected to subagents, long-term memory, scheduled jobs, tools, local voice and per-project rules.",
      caption: "How Sam is wired, drawn for this page. No chats or personal data.",
    },
    gallery: [
      {
        src: samBakeoff,
        alt: "Memory bake-off table: four setups compared on recall, key facts kept, wrong facts and cost per run. Self-hosted Honcho with Claude Haiku 5.5 scored 10 of 10, 28 of 28, no wrong facts, 2 cents per run.",
        caption: "The memory bake-off, November 2026: the winning setup is the one Sam runs on now.",
      },
    ],
  },
];
