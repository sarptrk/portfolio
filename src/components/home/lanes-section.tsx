import type { CSSProperties } from "react";
import { lanes } from "@/content/home";
import { projects } from "@/content/projects";

// The headline, unpacked: games, tools and AI agents, each with the projects that belong to it.
// A project chip jumps to that project's stop on the cable map below.
// data-scene-quiet: from here on the 3D network settles and dims, so nothing moves behind text.
export function LanesSection() {
  return (
    <section
      data-scene-quiet
      aria-labelledby="lanes-heading"
      className="relative bg-[linear-gradient(to_bottom,transparent,var(--color-graphite)_24svh)] pt-[18svh]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <h2 id="lanes-heading" className="type-label text-muted">
          {lanes.heading}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {lanes.items.map((lane) => (
            <li key={lane.name} className="flex flex-col rounded-3xl border border-white/[0.08] bg-surface p-6 md:p-8">
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">{lane.name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{lane.text}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label={lanes.projectsLabel}>
                {lane.projects.map((slug) => {
                  const project = projects.find((p) => p.slug === slug);
                  // A typo in home.ts should stop the build, not quietly drop a chip.
                  if (!project) throw new Error(`home.ts lanes: no project with the slug "${slug}"`);
                  return (
                    <li key={slug}>
                      <a
                        href={`#project-${slug}`}
                        style={{ "--tone": project.tone } as CSSProperties}
                        className="pressable inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[13px] hover:border-white/30 hover:bg-white/[0.04]"
                      >
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-(--tone)" />
                        {project.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
