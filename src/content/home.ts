// DRAFT 2026-11-26 (plan: docs/plan-home-v2.md). Waiting for Sarp's OK on the wording.
// Home page copy that is not about one project. Facts trace to /root/career/cv/cv-facts.md.
// Lanes list project slugs, never titles, so names and colours come from projects.ts.

export const heroActions = {
  primary: { label: "See my work", href: "#work" },
  secondary: { label: "Get in touch", href: "#contact" },
  place: "Berlin", // shown with the local time next to it once the page runs in the browser
};

export type Lane = {
  name: string;
  text: string;
  projects: string[]; // slugs from projects.ts
};

// The three kinds of work in the headline "I build games, tools and AI agents."
export const lanes = {
  heading: "What I build",
  projectsLabel: "Projects", // read out by screen readers for each card's row of project links
  items: [
    {
      name: "Games",
      text: "A Minecraft network, then Roblox games: plugins, game code, monetisation and live events.",
      projects: ["origins", "auahi", "santoro"],
    },
    {
      name: "Tools",
      text: "Discord bots, a staff platform for a Roblox game, my family company's website. The newer ones built with AI under my direction.",
      projects: ["origins", "santoro", "derimak"],
    },
    {
      name: "AI agents",
      text: "Agents that do real work. Mine runs around the clock on my own server.",
      projects: ["sam"],
    },
  ] satisfies Lane[],
};

// From the CV's Skills section (v7), trimmed to what the projects on this site show. Shown in the about band.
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
