import type { Metadata, ResolvingMetadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { projectPage } from "@/content/ui";
import { ClusterMark } from "@/components/network/cluster-mark";
import { ProjectPager } from "@/components/project-pager";

// Build one static page per project in projects.ts.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export async function generateMetadata(
  { params }: PageProps<"/work/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  // Setting openGraph here replaces the parent's whole openGraph, so take the site's preview image
  // (app/opengraph-image.jpg) over from the parent, or shared links would show no picture.
  const parentImages = (await parent).openGraph?.images ?? [];
  const title = `${project.title} · ${site.name}`;
  return {
    title: project.title,
    description: project.tagline,
    openGraph: { title, description: project.tagline, images: parentImages },
    twitter: { card: "summary_large_image", title, description: project.tagline, images: parentImages },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound(); // unknown slug -> the 404 page

  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="pt-28 pb-24 md:pt-36" style={{ "--tone": project.tone } as CSSProperties}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Link href="/#work" className="pressable text-link inline-flex items-center gap-2 text-[15px] text-muted hover:text-ink">
          <span aria-hidden="true">←</span>
          {projectPage.backLink}
        </Link>

        <header className="mt-12 max-w-4xl">
          <p className="type-label text-muted">
            {project.period} · {project.role}
          </p>
          <h1 className="type-display mt-5">{project.title}</h1>
          <p className="mt-6 max-w-[40rem] text-2xl leading-snug tracking-[-0.015em] text-ink/90 md:text-3xl">
            {project.tagline}
          </p>
          <ClusterMark active={index} className="mt-12 h-14 w-full max-w-[26rem]" />
        </header>

        {/* The real screenshot, when the project has one. Without one, the cluster drawing above is the picture. */}
        {project.visual && (
          <figure className="mt-14">
            <Image
              src={project.visual.src}
              alt={project.visual.alt}
              sizes="(min-width: 80rem) 76rem, 100vw"
              className="h-auto w-full rounded-3xl border border-white/[0.08]"
              loading="eager"
            />
            {project.visual.caption && (
              <figcaption className="mt-4 text-[15px] text-muted">{project.visual.caption}</figcaption>
            )}
          </figure>
        )}

        <div className="mt-16 grid gap-14 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-20">
          <div>
            {/* The case study when the project has one; until then the short story from projects.ts. */}
            {project.caseStudy ? (
              <div className="flex flex-col gap-14">
                <section aria-labelledby="context-heading">
                  <h2 id="context-heading" className="type-label text-muted">
                    {projectPage.contextLabel}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink/90 md:text-xl md:leading-relaxed">
                    {project.caseStudy.context}
                  </p>
                </section>

                <section aria-labelledby="built-heading">
                  <h2 id="built-heading" className="type-label text-muted">
                    {projectPage.builtLabel}
                  </h2>
                  <ul className="mt-5 flex flex-col gap-4">
                    {project.caseStudy.built.map((item) => (
                      // A small dot in the project's colour in front of each point.
                      <li
                        key={item}
                        className="relative pl-6 text-[17px] leading-relaxed text-ink/90 before:absolute before:top-[0.68em] before:left-0 before:size-1.5 before:rounded-full before:bg-(--tone)"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                <section aria-labelledby="result-heading">
                  <h2 id="result-heading" className="type-label text-muted">
                    {projectPage.resultLabel}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink/90 md:text-xl md:leading-relaxed">
                    {project.caseStudy.result}
                  </p>
                </section>
              </div>
            ) : (
              <p className="text-lg leading-relaxed text-ink/90 md:text-xl md:leading-relaxed">{project.summary}</p>
            )}

            {project.whoDidWhat && (
              <aside className="mt-10 rounded-2xl border border-white/[0.08] bg-surface p-6">
                <h2 className="type-label text-muted">{projectPage.whoDidWhatLabel}</h2>
                <p className="mt-3 text-[17px] leading-relaxed">{project.whoDidWhat}</p>
              </aside>
            )}
          </div>

          <dl className="flex flex-col gap-8 border-t border-white/[0.08] pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <div>
              <dt className="type-label text-muted">{projectPage.roleLabel}</dt>
              <dd className="mt-2 text-lg">{project.role}</dd>
            </div>
            <div>
              <dt className="type-label text-muted">{projectPage.periodLabel}</dt>
              <dd className="mt-2 text-lg">{project.period}</dd>
            </div>
            <div>
              <dt className="type-label text-muted">{projectPage.stackLabel}</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 bg-surface px-3 py-1 font-mono text-[12.5px] text-ink/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            {/* Public places to see the work (opens in a new tab). Only projects that have one. */}
            {project.links && (
              <div>
                <dt className="type-label text-muted">{projectPage.linksLabel}</dt>
                <dd className="mt-2">
                  <ul className="flex flex-col gap-2">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link inline-flex items-center gap-1.5 text-lg hover:text-ink"
                        >
                          {link.label}
                          <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* More screens, two per row on wide screens. Lazy: they sit below the fold. */}
        {project.gallery && (
          <section aria-labelledby="gallery-heading" className="mt-24">
            <h2 id="gallery-heading" className="type-label text-muted">
              {projectPage.galleryLabel}
            </h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-8">
              {project.gallery.map((shot) => (
                <figure key={shot.alt}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    sizes="(min-width: 80rem) 37rem, (min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full rounded-2xl border border-white/[0.08]"
                  />
                  {shot.caption && <figcaption className="mt-3 text-[15px] text-muted">{shot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="mt-24">
          <ProjectPager previous={previous} next={next} />
        </div>
      </div>
    </main>
  );
}
