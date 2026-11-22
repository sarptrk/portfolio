import Link from "next/link";
import { aboutTeaser } from "@/content/about";

// The first section after the work section. data-scene-quiet tells the network to settle and dim.
export function AboutTeaser() {
  return (
    <section data-scene-quiet aria-labelledby="about-teaser-heading" className="relative flex min-h-[90svh] items-center py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-linear-to-r from-graphite via-graphite/90 to-graphite/40 md:w-[65%] md:to-transparent"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-[36rem]">
          <h2 id="about-teaser-heading" className="type-heading text-balance">
            {aboutTeaser.heading}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{aboutTeaser.text}</p>
          <Link
            href="/about"
            className="pressable mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[15px] hover:border-white/40 hover:bg-white/[0.04]"
          >
            {aboutTeaser.link}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
