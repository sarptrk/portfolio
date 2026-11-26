import { AccentText } from "@/components/accent-text";
import { contact } from "@/content/contact";

// Email, GitHub and LinkedIn as three large rows.
// Used on the home page (end of the light band, surface "light") and on /contact (surface "dark").
// `headingLevel` keeps the outline right: h2 inside the home page, h1 on its own page.
type ContactBlockProps = {
  headingLevel?: "h1" | "h2";
  surface?: "light" | "dark";
};

export function ContactBlock({ headingLevel = "h2", surface = "light" }: ContactBlockProps) {
  const Heading = headingLevel;

  // The same rows on both backgrounds: only the text and line colours change.
  const dark = surface === "dark";
  const muted = dark ? "text-muted" : "text-muted-dark";
  const line = dark ? "border-white/10" : "border-black/10";
  const value = dark ? "text-ink group-hover:text-white" : "text-ink-dark group-hover:text-black";

  return (
    <div className="max-w-3xl">
      <p className={`type-label ${muted}`}>{contact.label}</p>
      <Heading id="contact-heading" className="type-title mt-4">
        <AccentText text={contact.heading} accent={contact.accentWord} />
      </Heading>
      <p className={`mt-5 max-w-[32rem] text-lg leading-relaxed ${muted}`}>{contact.text}</p>

      <ul className={`mt-12 border-t ${line}`}>
        {contact.links.map((link) => {
          const external = link.href.startsWith("http");
          return (
            <li key={link.label} className={`border-b ${line}`}>
              <a
                href={link.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className={`type-label w-24 shrink-0 ${muted}`}>{link.label}</span>
                <span className={`text-[17px] tracking-[-0.01em] transition-colors [overflow-wrap:anywhere] sm:text-2xl ${value}`}>
                  {link.value}
                  <span
                    aria-hidden="true"
                    className={`ml-3 inline-block transition-transform group-hover:translate-x-1 motion-reduce:transition-none ${muted}`}
                  >
                    {external ? "↗" : "→"}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
