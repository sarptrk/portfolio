// APPROVED 2026-11-23: Sarp handed the wording to Sam ("you can make them"). Facts still trace to cv-facts.md.
// 2026-11-26: "at 13" kept once (the /about intro); elsewhere the start is dated 2017 (Sarp: "since 13" read unprofessional).
// The portrait (media/sarp-portrait.webp) is Sarp's CV photo, background removed and turned black and white locally (Sarp asked for it, 2026-11-23).
// About copy. Every claim traces to /root/career/cv/cv-facts.md
// (sections: Coding history, Ventures, Projects, Education and languages)
// or to the approved src/content/projects.ts.

// Home page, right after the hero (Sarp 2026-11-26: "me" first, then the projects).
// DRAFT 2026-11-26: text reworded so it doesn't repeat the hero's "since 2017" directly below it.
export const aboutTeaser = {
  label: "About",
  heading: "From Discord bots to AI agents.",
  text: "I'm Sarp. I started out writing Discord bots, helped run a Minecraft network, bought, rebuilt and sold a Roblox game with a partner, and now I build AI agents. I study Creative Industries Management at SRH Berlin.",
  link: "More about me",
};

export const aboutPage = {
  label: "About",
  heading: "Self-taught, one project at a time.",
  intro:
    "I'm Sarp, a developer and creative technologist in Berlin. I wrote my first Discord bot at 13 and kept going: game servers, Roblox games, dashboards and now AI agents. I like the part where an idea turns into something people can actually use.",
  photoAlt: "Black-and-white portrait of Sarp Türker: curly dark hair, small hoop earrings, white T-shirt.",
  timelineHeading: "Origin",
  educationHeading: "Education",
  languagesHeading: "Languages",
  cvButton: "Download CV",
  cvFile: "/sarp-turker-cv.pdf", // public/sarp-turker-cv.pdf: the approved CV without the phone number
  cvDownloadName: "Sarp-Turker-CV.pdf",
  cvNote: "PDF, one page",
  // Quiet link at the bottom of /about to the making-of page.
  processLink: "How this site was made",
};

export type TimelineEntry = {
  period: string;
  title: string;
  text: string;
  projectSlug?: string; // links the entry to its project page
};

export const timeline: TimelineEntry[] = [
  {
    period: "2017",
    title: "First Discord bots",
    text: "Taught myself JavaScript by writing Discord bots. The first ones, from 2017, are still on my GitHub.",
    projectSlug: "origins",
  },
  {
    period: "2019 – 2022",
    title: "A Minecraft network",
    text: "A BungeeCord proxy linking a lobby to game servers, custom Java plugins and a builder team. Joined as staff, left as co-owner.",
    projectSlug: "origins",
  },
  {
    period: "2023",
    title: "High school diploma",
    text: "Graduated from ALEV Schools in Istanbul.",
  },
  {
    period: "2024",
    title: "Digital fashion on Roblox",
    text: "Ran two digital fashion ventures, Voriana and V6, and sold both.",
  },
  {
    period: "2024",
    title: "Santoro starts",
    text: "Started a pizza-restaurant roleplay group on Roblox with a team of four.",
    projectSlug: "santoro",
  },
  {
    period: "2025",
    title: "Auahi",
    text: "Bought a Roblox café game with a partner at about 25,000 members, rebuilt it and sold it at 27,000+.",
    projectSlug: "auahi",
  },
  {
    period: "2025",
    title: "SRH Berlin",
    text: "Started a B.A. in Creative Industries Management.",
  },
  {
    period: "2025 – 2026",
    title: "Santoro's staff platform",
    text: "Built the dashboard and the backend for Santoro's relaunch as the only developer, partly by hand and partly by directing Claude Code.",
    projectSlug: "santoro",
  },
  {
    period: "2026",
    title: "Sam and Derimak",
    text: "Set up Sam, my own AI agent, and brought my family company's website up to date with it.",
    projectSlug: "sam",
  },
  {
    period: "Now",
    title: "Games, AI & automation",
    text: "Studying in Berlin and building AI agents.",
  },
];

export const education = [
  { period: "2025 – 2029", title: "B.A. Creative Industries Management", place: "SRH Berlin" },
  { period: "2023", title: "High school diploma", place: "ALEV Schools, Istanbul" },
];

export const languages = [
  { name: "Turkish", level: "Native" },
  { name: "English", level: "C1" },
  { name: "German", level: "B1" },
];

// From the CV's Skills section (v7), trimmed to what the projects on this site show. Shown on /about.
export const toolkit = {
  heading: "Toolkit",
  groups: [
    { name: "AI", items: ["LLM agents", "Multi-model workflows", "Local LLMs", "Automation"] },
    {
      name: "Development",
      items: ["TypeScript", "JavaScript", "Java", "React", "Next.js", "Node.js", "MongoDB", "Docker", "Linux"],
    },
    { name: "Games", items: ["Roblox Studio", "Lua/Luau", "Game economy design", "Live events"] },
    { name: "Product", items: ["Product ownership", "Roadmapping", "Figma"] },
  ],
};
