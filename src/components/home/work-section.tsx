import { projects } from "@/content/projects";
import { CableMap } from "./cable-map";

// The five projects in the order they happened, joined by one cable running down the page.
// The 3D network belongs to the hero; the lanes above already told it to settle, and this section's
// background covers it.
export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative scroll-mt-14 bg-graphite"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <CableMap projects={projects} />
      </div>
    </section>
  );
}
