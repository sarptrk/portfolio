import { site } from "@/content/site";
import { hero } from "@/content/ui";
import { AccentText } from "@/components/accent-text";

// First screen: who Sarp is, in three lines. The network lives to the right (desktop) or above (phone).
export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative flex min-h-svh items-end pb-[14svh] md:items-center md:pb-0">
      {/* Scrim: keeps the text area calm and readable over the scene. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-linear-to-r from-graphite via-graphite/75 to-transparent md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-t from-graphite via-graphite/85 to-transparent md:hidden"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-[40rem]">
          <p className="type-label text-muted">
            {site.role} · {site.focus}
          </p>
          <h1 id="hero-heading" className="type-display mt-5 text-balance">
            <AccentText text={site.headline} accent={hero.accentWord} />
          </h1>
          <p className="mt-6 max-w-[28rem] text-lg leading-relaxed text-muted md:text-xl">{site.intro}</p>
        </div>
      </div>
    </section>
  );
}
