// APPROVED 2026-11-23: Sarp handed the wording to Sam ("you can make them"). Facts still trace to cv-facts.md.
// Contact copy. Email, GitHub and LinkedIn come from /root/career/cv/cv-facts.md (Contact).
// No phone number on the site.

export const contact = {
  label: "Contact",
  heading: "Say hello.",
  accentWord: "hello", // the one blue word on the contact screen
  text: "Email is the fastest way to reach me. My code lives on GitHub, my experience on LinkedIn.",
  links: [
    { label: "Email", value: "sarp.turker@hotmail.com", href: "mailto:sarp.turker@hotmail.com" },
    { label: "GitHub", value: "github.com/sarptrk", href: "https://github.com/sarptrk" },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/sarp-turker-a57601397",
      href: "https://www.linkedin.com/in/sarp-turker-a57601397",
    },
  ],
};

// The form on /contact (Sarp 2026-12-03: "make a contact form ... without needing backend").
// It writes an email in the visitor's own mail app (mailto); nothing leaves the browser.
// Sarp 2026-12-03: mailto is enough for a personal portfolio, no form service.
// DRAFT 2026-12-03: form copy by Sam.
export const contactForm = {
  to: "sarp.turker@hotmail.com",
  subject: "Message from sarpturker.vercel.app",
  label: "Or write here",
  name: "Your name",
  email: "Your email",
  message: "Message",
  send: "Send message",
  mailtoNote: "Opens your mail app with the message filled in.",
};
