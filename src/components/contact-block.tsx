import { contact } from "@/content/contact";

// Email, GitHub and LinkedIn as three large rows. Used on the home page and on /contact.
// `headingLevel` keeps the outline right: h2 inside the home page, h1 on its own page.
export function ContactBlock({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <div className="max-w-3xl">
      <p className="type-label text-muted">{contact.label}</p>
      <Heading id="contact-heading" className="type-title mt-4">
        {contact.heading}
      </Heading>
      <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-muted">{contact.text}</p>

      <ul className="mt-12 border-t border-white/[0.08]">
        {contact.links.map((link) => {
          const external = link.href.startsWith("http");
          return (
            <li key={link.label} className="border-b border-white/[0.08]">
              <a
                href={link.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className="type-label w-24 shrink-0 text-muted">{link.label}</span>
                <span className="text-[17px] tracking-[-0.01em] text-ink transition-colors [overflow-wrap:anywhere] group-hover:text-white sm:text-2xl">
                  {link.value}
                  <span
                    aria-hidden="true"
                    className="ml-3 inline-block text-muted transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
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
