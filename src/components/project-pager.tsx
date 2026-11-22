import Link from "next/link";
import type { Project } from "@/content/projects";
import { projectPage } from "@/content/ui";

// Previous / next project at the bottom of a project page. The list wraps around.
export function ProjectPager({ previous, next }: { previous: Project; next: Project }) {
  return (
    <nav aria-label={projectPage.pagerLabel} className="grid gap-4 sm:grid-cols-2">
      <PagerLink project={previous} label={projectPage.previousLabel} direction="previous" />
      <PagerLink project={next} label={projectPage.nextLabel} direction="next" />
    </nav>
  );
}

function PagerLink({
  project,
  label,
  direction,
}: {
  project: Project;
  label: string;
  direction: "previous" | "next";
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      rel={direction === "next" ? "next" : "prev"}
      className={`pressable group flex flex-col gap-2 rounded-2xl border border-white/[0.08] bg-surface p-6 hover:border-white/20 hover:bg-raised ${
        direction === "next" ? "sm:items-end sm:text-right" : ""
      }`}
    >
      <span className="type-label text-muted">
        {direction === "previous" && <span aria-hidden="true">← </span>}
        {label}
        {direction === "next" && <span aria-hidden="true"> →</span>}
      </span>
      <span className="text-2xl font-semibold tracking-[-0.02em]">{project.title}</span>
      <span className="text-[15px] text-muted">{project.tagline}</span>
    </Link>
  );
}
