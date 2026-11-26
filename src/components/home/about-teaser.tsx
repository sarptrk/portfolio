import Image from "next/image";
import Link from "next/link";
import { aboutPage, aboutTeaser, languages } from "@/content/about";
import { toolkit } from "@/content/home";
import portrait from "@/content/media/sarp-portrait.webp";

// The light band after the work: who Sarp is, what he works with, which languages he speaks.
// The contact section below continues the same light background.
export function AboutTeaser() {
  return (
    <section aria-labelledby="about-teaser-heading" data-surface="light" className="relative bg-paper py-24 text-ink-dark md:py-36">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-20">
        <figure className="w-full max-w-[16rem] self-start overflow-hidden rounded-2xl border border-black/5 bg-[radial-gradient(ellipse_80%_60%_at_50%_32%,#ffffff_0%,#e4e4e9_75%)] md:max-w-none">
          <Image src={portrait} alt={aboutPage.photoAlt} sizes="(min-width: 768px) 20rem, 16rem" className="h-auto w-full" />
        </figure>

        <div>
          <h2 id="about-teaser-heading" className="type-heading text-balance">
            {aboutTeaser.heading}
          </h2>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-muted-dark">{aboutTeaser.text}</p>
          <Link
            href="/about"
            className="pressable mt-8 inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-[15px] hover:border-black/40 hover:bg-black/[0.04]"
          >
            {aboutTeaser.link}
            <span aria-hidden="true">→</span>
          </Link>

          <div className="mt-16 grid gap-10 border-t border-black/10 pt-10 sm:grid-cols-2">
            <section aria-labelledby="toolkit-heading" className="sm:col-span-2">
              <h3 id="toolkit-heading" className="type-label text-muted-dark">
                {toolkit.heading}
              </h3>
              <dl className="mt-5 grid gap-6 sm:grid-cols-2">
                {toolkit.groups.map((group) => (
                  <div key={group.name}>
                    <dt className="text-[15px] font-semibold">{group.name}</dt>
                    <dd className="mt-2">
                      <ul className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <li key={item} className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-[13px]">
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
              <h3 id="home-languages-heading" className="type-label text-muted-dark">
                {aboutPage.languagesHeading}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
                {languages.map((language) => (
                  <li key={language.name}>
                    {language.name} <span className="text-muted-dark">{language.level}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
