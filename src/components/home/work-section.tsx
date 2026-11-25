import { projects } from "@/content/projects";
import { CableMap } from "./cable-map";

// The five projects in the order they happened, joined by one cable running down the page.
// The 3D network belongs to the hero: data-scene-quiet tells it to settle and dim as this section arrives,
// and the section's own background covers it from there on.
export function WorkSection() {
  return (
    <section
      id="work"
      data-scene-quiet
      aria-labelledby="work-heading"
      className="relative scroll-mt-14 bg-[linear-gradient(to_bottom,transparent,var(--color-graphite)_40svh)]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <CableMap projects={projects} />
      </div>
    </section>
  );
}
