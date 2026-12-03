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
// Two modes, picked by `accessKey`:
// - empty: the form writes an email in the visitor's own mail app (mailto). Nothing leaves the browser.
// - set: the form posts to Web3Forms, which emails the message to Sarp. The access key is public by
//   design (it can only send mail to Sarp), so it may live here. Setting it also adds the matching
//   section to the privacy notice (src/content/legal.ts).
// DRAFT 2026-12-03: form copy by Sam.
export const contactForm = {
  accessKey: "",
  endpoint: "https://api.web3forms.com/submit",
  to: "sarp.turker@hotmail.com",
  subject: "Message from sarpturker.vercel.app",
  label: "Or write here",
  name: "Your name",
  email: "Your email",
  message: "Message",
  send: "Send message",
  sending: "Sending…",
  sent: "Thanks, your message is on its way. I'll answer by email.",
  failed: "That didn't go through. Please email me directly at sarp.turker@hotmail.com.",
  mailtoNote: "Opens your mail app with the message filled in.",
  privacyNote: "What happens with your message:",
  privacyLink: { label: "privacy notice", href: "/privacy" },
};
