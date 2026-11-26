import Image from "next/image";
import Link from "next/link";
import { aboutPage, aboutTeaser, languages } from "@/content/about";
import { toolkit } from "@/content/home";
import portrait from "@/content/media/sarp-portrait.webp";

// Who Sarp is, right after the hero and before the projects. Dark, in the same style as /about:
// text left, portrait right; below it what he works with and which languages he speaks.
// data-scene-quiet: from here on the 3D network settles and dims, so nothing moves behind text.
// The background fades in from transparent, so the hero's network sinks into the page.
export function AboutTeaser() {
  return (
    <section
      id="about"
      data-scene-quiet
      aria-labelledby="about-teaser-heading"
      className="relative scroll-mt-14 bg-[linear-gradient(to_bottom,transparent,var(--color-graphite)_24svh)] pt-[18svh]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-20">
          <div>
            <p className="type-label text-muted">{aboutTeaser.label}</p>
            <h2 id="about-teaser-heading" className="type-title mt-5 text-balance">
              {aboutTeaser.heading}
            </h2>
            <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-ink/90 md:text-xl md:leading-relaxed">
              {aboutTeaser.text}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="pressable inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[15px] hover:border-white/40 hover:bg-white/[0.04]"
              >
                {aboutTeaser.link}
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={aboutPage.cvFile}
                download={aboutPage.cvDownloadName}
                className="pressable inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[15px] hover:border-white/40 hover:bg-white/[0.04]"
              >
                {aboutPage.cvButton}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          {/* The portrait has a transparent background; the soft light behind the head comes from CSS. */}
          <figure className="relative w-full max-w-[18rem] overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(ellipse_80%_60%_at_50%_32%,#2e2e34_0%,#141416_70%)] md:max-w-[22rem] md:justify-self-end">
            <Image src={portrait} alt={aboutPage.photoAlt} sizes="(min-width: 768px) 22rem, 18rem" className="h-auto w-full" />
          </figure>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/[0.08] pt-10 md:mt-20 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-20">
          <section aria-labelledby="toolkit-heading">
            <h3 id="toolkit-heading" className="type-label text-muted">
              {toolkit.heading}
            </h3>
            <dl className="mt-5 grid gap-6 sm:grid-cols-2">
              {toolkit.groups.map((group) => (
                <div key={group.name}>
                  <dt className="text-[15px] font-semibold">{group.name}</dt>
                  <dd className="mt-2">
                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="rounded-full border border-white/10 bg-surface px-2.5 py-1 text-[13px] text-ink/85">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="home-languages-heading">
            <h3 id="home-languages-heading" className="type-label text-muted">
              {aboutPage.languagesHeading}
            </h3>
            <ul className="mt-5 flex flex-col gap-2 text-[15px]">
              {languages.map((language) => (
                <li key={language.name}>
                  {language.name} <span className="text-muted">{language.level}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
