import { projects } from "@/content/projects";
import { CableMap } from "./cable-map";

// The projects in the order they happened, joined by one cable running down the page.
// The 3D network belongs to the hero; the About teaser above already told it to settle, and this section's
// background covers it. overflow-x-clip: the soft light behind each card is wider than the screen on
// narrow windows; clip it instead of letting the page scroll sideways (clip keeps sticky working).
export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative scroll-mt-14 overflow-x-clip bg-graphite"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <CableMap projects={projects} />
      </div>
    </section>
  );
}
