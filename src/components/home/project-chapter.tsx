import Link from "next/link";
import type { Project } from "@/content/projects";
import { workSection } from "@/content/ui";

// One project in the work section. data-project-chapter tells the 3D scene where the
// project sits on the page, so its cluster lights up while this text is in the middle of the screen.
export function ProjectChapter({ project }: { project: Project }) {
  return (
    <article
      data-project-chapter
      aria-labelledby={`project-${project.slug}`}
      className="relative flex min-h-svh items-center py-24"
    >
      {/* Desktop scrim on the text side, so the lit cluster never sits behind body text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[60%] bg-linear-to-r from-graphite via-graphite/85 to-transparent md:block"
      />

      {/* On phones the cluster shows in the top part of the screen and the text sits below it. */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-[40svh] sm:px-8 md:pt-0">
        <div className="max-w-[34rem] rounded-2xl border border-white/[0.06] bg-graphite/85 p-6 backdrop-blur-md md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
          <p className="type-label text-muted">
            {project.period} · {project.role}
          </p>
          <h3 id={`project-${project.slug}`} className="type-title mt-4">
            {project.title}
          </h3>
          <p className="mt-4 text-xl leading-snug tracking-[-0.01em] text-ink/90 md:text-2xl">{project.tagline}</p>
          <p className="mt-6 text-[15px] leading-relaxed text-muted md:text-base">{project.summary}</p>
          <Link
            href={`/work/${project.slug}`}
            className="pressable mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[15px] hover:border-white/40 hover:bg-white/[0.04]"
          >
            {workSection.readMore}
            <span className="sr-only">: {project.title}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
