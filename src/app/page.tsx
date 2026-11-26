import { NetworkStage } from "@/components/network/network-stage";
import { HeroSection } from "@/components/home/hero-section";
import { LanesSection } from "@/components/home/lanes-section";
import { WorkSection } from "@/components/home/work-section";
import { AboutTeaser } from "@/components/home/about-teaser";
import { ContactBlock } from "@/components/contact-block";

// Home: hero -> about (who Sarp is) -> lanes (what he builds) -> work (the cable map) -> contact.
// Sarp 2026-11-26: "me" first, then the projects. All dark, like /about and /contact.
// The 3D network stays fixed behind the page but only plays in the hero: from the about section on
// it settles, and the sections' own backgrounds cover it.
export default function HomePage() {
  return (
    <main>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <NetworkStage />
      </div>

      <div className="relative z-10">
        <HeroSection />
        <AboutTeaser />
        <LanesSection />
        <WorkSection />
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="relative isolate scroll-mt-14 overflow-hidden bg-graphite pt-16 pb-28 md:pt-20 md:pb-40"
        >
          {/* The same soft light as on /contact, faded out at the top so the section has no hard edge. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_22%_25%,rgb(255_255_255/0.07),transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_45%)]"
          />
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <ContactBlock />
          </div>
        </section>
      </div>
    </main>
  );
}
