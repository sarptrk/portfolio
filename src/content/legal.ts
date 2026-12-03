// APPROVED 2026-11-23: Sarp handed the wording to Sam ("you can make them"). Facts still trace to cv-facts.md.
// Legal copy for /impressum and /privacy.
// DRAFT, NOT LEGAL ADVICE: written by an AI agent from the usual German structure
// (Impressum per § 5 DDG and § 18 (2) MStV; privacy notice per Art. 13 GDPR).
// Privacy notice: read and approved by Sarp 2026-12-03 (not a lawyer's review). Impressum: still to be read.
// Name and email: /root/career/cv/cv-facts.md. Postal address: given by Sarp in chat 2026-12-03 (no apartment number, his choice).
//
// Open points for Sarp (not shown on the page):
// - § 5 DDG asks for a way to reach you quickly and directly. Email alone may not be
//   enough; a contact form or a second channel is the usual answer. Decide before go-live.
// - Vercel facts checked 2026-12-03: address and DPF certification from vercel.com/legal/privacy-notice
//   (effective 1 Jun 2026); 1 hour log retention on Hobby from vercel.com/docs/logs/runtime (updated 28 Aug 2026).

import { contactForm } from "./contact";

// A paragraph is either plain text or a visible placeholder for a missing fact.
export type LegalParagraph = string | { placeholder: string };

// Facts from web3forms.com/privacy (last updated 13 Jul 2026), checked 2026-12-03. DRAFT until Sarp reads it.
const contactFormSection: LegalSection = {
  heading: "Contact form",
  paragraphs: [
    "If you use the contact form, your name, email address and message are sent to me as an email through Web3Forms, a service of Web3Creative (India), which processes them on my behalf. Web3Forms runs on Amazon Web Services, Cloudflare and Hetzner, and uses the spam filters CleanTalk and Akismet, which may receive your IP address and email address.",
    "Transfers outside the EU rely on the EU Standard Contractual Clauses in Web3Forms' data processing agreement. Web3Forms keeps submissions for at most three years. I use your message only to answer you; the legal basis is the same as for email (see above).",
  ],
};

export type LegalSection = {
  heading: string;
  paragraphs: LegalParagraph[];
};

export const impressum = {
  label: "Legal notice",
  heading: "Impressum",
  sections: [
    {
      heading: "Information according to § 5 DDG",
      paragraphs: [
        "Sarp Türker",
        "Köpenicker Str. 43",
        "10179 Berlin",
        "Germany",
      ],
    },
    {
      heading: "Contact",
      paragraphs: ["Email: sarp.turker@hotmail.com"],
    },
    {
      heading: "Responsible for the content according to § 18 (2) MStV",
      paragraphs: ["Sarp Türker, address as above."],
    },
    {
      heading: "Links to other websites",
      paragraphs: [
        "This site links to other websites, such as GitHub and LinkedIn. I have no influence on their content, and their operators are responsible for it.",
      ],
    },
  ] satisfies LegalSection[],
};

export const privacy = {
  label: "Privacy",
  heading: "Privacy notice",
  intro:
    "This is a small personal website. It has no user accounts, no contact form, no cookies and no analytics. This notice explains the little personal data that is processed anyway.",
  sections: [
    {
      heading: "Who is responsible",
      paragraphs: [
        "Sarp Türker",
        "Köpenicker Str. 43, 10179 Berlin, Germany",
        "Email: sarp.turker@hotmail.com",
      ],
    },
    {
      heading: "Hosting and server logs",
      paragraphs: [
        "This website is a static site hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.",
        "When you open a page, your browser sends technical data that the host processes to deliver the page and keep the service secure: your IP address, the date and time, the page requested, the referring page, and your browser and operating system. The legal basis is Art. 6 (1) (f) GDPR: my legitimate interest in running a secure, working website.",
        "Vercel may process this data in the USA. Vercel Inc. is certified under the EU-U.S. Data Privacy Framework, so the transfer is based on the European Commission's adequacy decision for that framework (Art. 45 GDPR).",
        "The request logs I can see in my Vercel account are kept for one hour. Vercel itself deletes or anonymises log data once it no longer needs it to run and secure its service; it does not publish a fixed period.",
      ],
    },
    {
      heading: "No cookies, no tracking",
      paragraphs: [
        "This website sets no cookies and uses no analytics, tracking pixels or advertising tools.",
      ],
    },
    {
      heading: "Fonts",
      paragraphs: [
        "The fonts (Geist and Geist Mono) are served from this website itself. Your browser does not contact any font provider.",
      ],
    },
    {
      heading: "Email",
      paragraphs: [
        "If you write to me by email, I use your address and your message only to answer you. The legal basis is Art. 6 (1) (b) GDPR if your message is about a possible collaboration, and Art. 6 (1) (f) GDPR otherwise. I delete the emails when they are no longer needed.",
      ],
    },
    // Shown only once the contact form sends through Web3Forms (contactForm.accessKey is set).
    ...(contactForm.accessKey ? [contactFormSection] : []),
    {
      heading: "Links to other websites",
      paragraphs: [
        "Links to GitHub and LinkedIn only open those sites when you click them. From then on, their own privacy notices apply.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "You have the right to access, rectification, erasure and restriction of processing of your data, to data portability, and to object to processing (Art. 15 to 21 GDPR). You can also complain to a data protection authority, for example the Berlin Commissioner for Data Protection and Freedom of Information.",
        "For any data request, email sarp.turker@hotmail.com.",
      ],
    },
  ] satisfies LegalSection[],
  updated: "Last updated: 3 December 2026.",
};
