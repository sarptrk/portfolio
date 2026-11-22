import { projects } from "@/content/projects";
import { workSection } from "@/content/ui";
import { ProjectChapter } from "./project-chapter";

// The five projects, one per screen. While you scroll through them the network regroups
// into five clusters and lights the one you are reading about.
export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="relative scroll-mt-14">
      <div className="relative flex min-h-[70svh] items-end pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-graphite/70 to-transparent"
        />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <h2 id="work-heading" className="type-label text-muted">
            {workSection.heading}
          </h2>
          <p className="type-heading mt-4 max-w-[36rem] text-balance">{workSection.intro}</p>
        </div>
      </div>

      {projects.map((project) => (
        <ProjectChapter key={project.slug} project={project} />
      ))}
    </section>
  );
}
