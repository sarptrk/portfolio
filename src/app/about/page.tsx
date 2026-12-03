import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { aboutPage, education, languages, timeline, toolkit } from "@/content/about";
import { metadataCopy } from "@/content/ui";
import { projects } from "@/content/projects";
import portrait from "@/content/media/sarp-portrait.webp";

export const metadata: Metadata = {
  title: metadataCopy.aboutTitle,
  description: metadataCopy.aboutDescription,
};

export default function AboutPage() {
  return (
    <main className="pt-28 pb-24 md:pt-36">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-20">
          <header>
            <p className="type-label text-muted">{aboutPage.label}</p>
            <h1 className="type-title mt-5 text-balance">{aboutPage.heading}</h1>
            <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-ink/90 md:text-xl md:leading-relaxed">
              {aboutPage.intro}
            </p>

            {/* The approved CV without the phone number (Sarp's OK 2026-11-26), served from public/. */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={aboutPage.cvFile}
                download={aboutPage.cvDownloadName}
                aria-describedby="cv-note"
                className="pressable inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[15px] hover:border-white/40 hover:bg-white/[0.04]"
              >
                {aboutPage.cvButton}
                <span aria-hidden="true">↓</span>
              </a>
              <span id="cv-note" className="text-[13px] text-muted">
                {aboutPage.cvNote}
              </span>
            </div>
          </header>

          {/* The portrait has a transparent background; the soft light behind the head comes from CSS. */}
          <figure className="relative w-full max-w-[24rem] overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(ellipse_80%_60%_at_50%_32%,#2e2e34_0%,#141416_70%)] md:justify-self-end">
            <Image
              src={portrait}
              alt={aboutPage.photoAlt}
              sizes="(min-width: 768px) 24rem, 100vw"
              loading="eager"
              className="h-auto w-full"
            />
          </figure>
        </div>

        <section aria-labelledby="timeline-heading" className="mt-28">
          <h2 id="timeline-heading" className="type-label text-muted">
            {aboutPage.timelineHeading}
          </h2>
          <Timeline />
        </section>

        {/* What he works with, grouped. Lives only here (the home page links to this page). */}
        <section aria-labelledby="toolkit-heading" className="mt-28 border-t border-white/[0.08] pt-14">
          <h2 id="toolkit-heading" className="type-label text-muted">
            {toolkit.heading}
          </h2>
          <dl className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {toolkit.groups.map((group) => (
              <div key={group.name}>
                <dt className="text-lg font-semibold">{group.name}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full border border-white/10 bg-surface px-3 py-1 text-[14px] text-ink/85">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-28 grid gap-14 border-t border-white/[0.08] pt-14 md:grid-cols-2">
          <section aria-labelledby="education-heading">
            <h2 id="education-heading" className="type-label text-muted">
              {aboutPage.educationHeading}
            </h2>
            <ul className="mt-6 flex flex-col gap-5">
              {education.map((item) => (
                <li key={item.title}>
                  <p className="text-lg">{item.title}</p>
                  <p className="mt-1 text-[15px] text-muted">
                    {item.place} · {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="languages-heading">
            <h2 id="languages-heading" className="type-label text-muted">
              {aboutPage.languagesHeading}
            </h2>
            <ul className="mt-6 flex flex-col gap-3">
              {languages.map((language) => (
                <li key={language.name} className="flex items-baseline justify-between gap-6 border-b border-white/[0.06] pb-3 text-lg">
                  <span>{language.name}</span>
                  <span className="font-mono text-[14px] text-muted">{language.level}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Making-of, kept quiet: one text link at the very bottom. */}
        <p className="mt-20 text-[15px]">
          <Link href="/process" className="text-link inline-flex items-center gap-2 text-muted hover:text-ink">
            {aboutPage.processLink}
            <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </main>
  );
}

// 2017 -> now as a vertical line with a node per step, like a single cable running down the page.
function Timeline() {
  return (
    <ol className="relative mt-10 border-l border-white/[0.12] pl-8 md:pl-12">
      {timeline.map((entry, i) => {
        const project = projects.find((p) => p.slug === entry.projectSlug);
        const isLast = i === timeline.length - 1;
        return (
          <li key={`${entry.period}-${entry.title}`} className="relative pb-12 last:pb-0">
            {/* The node on the line. The last one ("now") is the only lit one. */}
            <span
              aria-hidden="true"
              className={`absolute top-[0.35rem] -left-[calc(2rem+5px)] h-[9px] w-[9px] rounded-full border md:-left-[calc(3rem+5px)] ${
                isLast ? "border-accent bg-accent" : "border-white/30 bg-graphite"
              }`}
            />
            <div className="grid gap-2 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8">
              <p className="font-mono text-[14px] text-muted">{entry.period}</p>
              <div className="max-w-[38rem]">
                <h3 className="text-xl font-semibold tracking-[-0.015em]">{entry.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{entry.text}</p>
                {project && (
                  <Link href={`/work/${project.slug}`} className="text-link mt-3 inline-block text-[15px] text-ink/90 hover:text-ink">
                    {project.title} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
