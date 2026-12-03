// APPROVED 2026-11-23: Sarp handed the wording to Sam ("you can make them"). Facts still trace to cv-facts.md.
// Interface copy: navigation, section labels, page labels, metadata, 404.
// Facts trace to /root/career/cv/cv-facts.md and src/content/projects.ts.

export const nav = {
  skipLink: "Skip to content",
  homeLabel: "Sarp Türker, home",
  links: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/about" },
    { label: "Process", href: "/process" }, // Sarp 2026-12-03: in the header too, not only the footer
    { label: "Contact", href: "/contact" },
  ],
};

export const footer = {
  copyright: "© 2026 Sarp Türker",
  builtWith: "Built with Next.js and three.js",
  links: [
    { label: "Process", href: "/process" },
    { label: "Impressum", href: "/impressum" },
    { label: "Privacy", href: "/privacy" },
  ],
};

// The one word of the hero headline that gets the blue accent.
export const hero = {
  accentWord: "agents.",
};

export const workSection = {
  heading: "Work",
  intro: "Six projects, from my first Discord bots to the AI agent that runs on my server.",
  readMore: "Open project",
};

export const projectPage = {
  backLink: "All work",
  roleLabel: "Role",
  periodLabel: "Period",
  stackLabel: "Stack",
  contextLabel: "Context",
  builtLabel: "What I built",
  resultLabel: "Result",
  whoDidWhatLabel: "Who did what",
  linksLabel: "See it",
  galleryLabel: "More screens",
  previousLabel: "Previous project",
  nextLabel: "Next project",
  pagerLabel: "More projects",
};

export const notFoundPage = {
  label: "404",
  heading: "This page is unplugged.",
  text: "The link you followed leads nowhere. The cable is still here, it just isn't connected.",
  homeLink: "Back to the home page",
};

export const metadataCopy = {
  siteTitle: "Sarp Türker · Developer & creative technologist",
  siteDescription:
    "Sarp Türker is a developer and creative technologist in Berlin. He builds games, tools and AI agents and has shipped his own projects since 2017.",
  aboutTitle: "About",
  aboutDescription: "How Sarp Türker went from his first Discord bots in 2017 to building AI agents.",
  contactTitle: "Contact",
  contactDescription: "How to reach Sarp Türker: email, GitHub and LinkedIn.",
  processTitle: "Process",
  processDescription:
    "How Sarp Türker's portfolio was made with his AI agent Sam: the moodboard, the versions, who decided what, and how the 3D network works.",
  impressumTitle: "Impressum",
  impressumDescription: "Legal notice for this website.",
  privacyTitle: "Privacy",
  privacyDescription: "How this website handles personal data.",
  notFoundTitle: "Page not found",
};
