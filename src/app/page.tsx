import { NetworkStage } from "@/components/network/network-stage";
import { HeroSection } from "@/components/home/hero-section";
import { LanesSection } from "@/components/home/lanes-section";
import { WorkSection } from "@/components/home/work-section";
import { AboutTeaser } from "@/components/home/about-teaser";
import { ContactBlock } from "@/components/contact-block";

// Home: hero -> lanes -> work (the cable map) -> about teaser -> contact.
// The 3D network stays fixed behind the page but only plays in the hero: from the lanes on
// it settles, and the sections' own backgrounds cover it.
export default function HomePage() {
  return (
    <main>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <NetworkStage />
      </div>

      <div className="relative z-10">
        <HeroSection />
        <LanesSection />
        <WorkSection />
        <AboutTeaser />
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="relative scroll-mt-14 bg-graphite py-28 md:bg-transparent md:bg-linear-to-b md:from-graphite/60 md:to-graphite md:py-40"
        >
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <ContactBlock />
          </div>
        </section>
      </div>
    </main>
  );
}
