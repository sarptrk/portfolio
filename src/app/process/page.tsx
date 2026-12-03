import type { Metadata } from "next";
import Image from "next/image";
import { AccentText } from "@/components/accent-text";
import { processPage, type ProcessShot } from "@/content/process";
import { metadataCopy } from "@/content/ui";

export const metadata: Metadata = {
  title: metadataCopy.processTitle,
  description: metadataCopy.processDescription,
};

// How this site was made: moodboard, versions, decisions, the 3D. Static page, no three.js.
// Text lives in src/content/process.ts; every claim there traces to STATUS.md, README.md or docs/adr/.
export default function ProcessPage() {
  const { moodboard, timeline, decisions, network } = processPage;

  return (
    <main className="pt-28 pb-24 md:pt-36">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <header className="max-w-4xl">
          <p className="type-label text-muted">{processPage.label}</p>
          <h1 className="type-title mt-5 text-balance">{processPage.heading}</h1>
          <p className="mt-8 max-w-[40rem] text-lg leading-relaxed text-pretty text-ink/90 md:text-xl md:leading-relaxed">
            {processPage.intro}
          </p>
        </header>

        <section aria-labelledby="moodboard-heading" className="mt-28 border-t border-white/[0.08] pt-14">
          <h2 id="moodboard-heading" className="type-label text-muted">
            {moodboard.heading}
          </h2>

          {/* The one blue word on this screen. */}
          <p className="mt-6 max-w-[48rem] text-3xl leading-[1.1] font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl">
            <AccentText text={moodboard.adjectives} accent={moodboard.accentWord} />
          </p>
          <p className="mt-4 text-[15px] text-muted">{moodboard.adjectivesNote}</p>
          <p className="mt-8 max-w-[42rem] text-lg leading-relaxed text-pretty text-ink/90">{moodboard.lead}</p>

          <div className="mt-12 grid gap-12 border-t border-white/[0.08] pt-10 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="type-label text-muted">{moodboard.colourHeading}</h3>
              <p className="mt-4 max-w-[34rem] leading-relaxed text-pretty text-ink/90">{moodboard.colourText}</p>

              {/* Plain colour chips: the moodboard's reference screenshots are not licensed for the site. */}
              <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 rounded-2xl border border-white/[0.08] bg-surface p-5 sm:grid-cols-4">
                {moodboard.swatches.map((swatch) => (
                  <li key={swatch.name}>
                    <span
                      aria-hidden="true"
                      className="block h-14 w-full rounded-lg border border-white/15"
                      style={{ backgroundColor: swatch.value }}
                    />
                    <span className="mt-3 block text-[14px]">{swatch.name}</span>
                    <span className="mt-0.5 block font-mono text-[12px] text-muted">{swatch.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="type-label text-muted">{moodboard.typeHeading}</h3>
              <p className="mt-4 max-w-[34rem] leading-relaxed text-pretty text-ink/90">{moodboard.typeText}</p>
              <ul className="mt-8 flex flex-col gap-5">
                {moodboard.fonts.map((font) => (
                  <li key={font.name} className="border-b border-white/[0.06] pb-5 last:border-0 last:pb-0">
                    <p className={font.mono ? "font-mono text-3xl" : "text-4xl tracking-[-0.03em]"}>{font.name}</p>
                    <p className="mt-1 text-[14px] text-muted">{font.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="timeline-heading" className="mt-28 border-t border-white/[0.08] pt-14">
          <h2 id="timeline-heading" className="type-label text-muted">
            {timeline.heading}
          </h2>

          {/* A plain vertical line with a node per stop: the same language as the About timeline, no motion. */}
          <ol className="relative mt-10 border-l border-white/[0.15] pl-8 md:pl-12">
            {timeline.entries.map((entry) => (
              <li key={`${entry.date}-${entry.title}`} className="relative pb-14 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute top-[0.4rem] -left-[calc(2rem+5px)] h-[9px] w-[9px] rounded-full border border-white/40 bg-graphite md:-left-[calc(3rem+5px)]"
                />
                <div className="grid gap-3 md:grid-cols-[6.5rem_minmax(0,1fr)] md:gap-8">
                  <p className="font-mono text-[13px] text-muted md:pt-1.5">{entry.date}</p>
                  <div className="max-w-[44rem]">
                    <h3 className="text-xl font-semibold tracking-[-0.015em]">{entry.title}</h3>
                    <p className="mt-2 leading-relaxed text-pretty text-muted">{entry.text}</p>
                    {entry.shot && <TimelineShot shot={entry.shot} />}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="decisions-heading" className="mt-28 border-t border-white/[0.08] pt-14">
          <h2 id="decisions-heading" className="type-label text-muted">
            {decisions.heading}
          </h2>

          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="type-label text-muted">{decisions.sarpHeading}</h3>
              <ul className="mt-6 flex flex-col gap-4">
                {decisions.sarp.map((item) => (
                  <li
                    key={item}
                    className="relative pl-5 leading-relaxed text-ink/90 before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-white/35"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="type-label text-muted">{decisions.samHeading}</h3>
              <ul className="mt-6 flex flex-col gap-4">
                {decisions.sam.map((item) => (
                  <li
                    key={item}
                    className="relative pl-5 leading-relaxed text-ink/90 before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-white/35"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/[0.08] pt-6">
            <p className="max-w-[52rem] text-[14px] text-pretty text-muted">{decisions.note}</p>
          </div>
        </section>

        <section aria-labelledby="network-heading" className="mt-28 border-t border-white/[0.08] pt-14">
          <h2 id="network-heading" className="type-label text-muted">
            {network.heading}
          </h2>
          <p className="mt-5 max-w-[42rem] text-lg leading-relaxed text-pretty text-ink/90">{network.intro}</p>

          <ol className="mt-10 border-t border-white/[0.08]">
            {network.items.map((item, index) => (
              <li
                key={item.title}
                className="grid gap-2 border-b border-white/[0.08] py-6 md:grid-cols-[3.5rem_minmax(0,1fr)] md:gap-8"
              >
                <span className="font-mono text-[13px] text-muted md:pt-1.5">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-1.5 max-w-[48rem] leading-relaxed text-pretty text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}

// Square pictures (the sketch) stay narrow; screenshots use the full text column.
function TimelineShot({ shot }: { shot: ProcessShot }) {
  const square = shot.src.width === shot.src.height;
  return (
    <figure className={square ? "mt-6 max-w-[26rem]" : "mt-6"}>
      <Image
        src={shot.src}
        alt={shot.alt}
        sizes={square ? "(min-width: 768px) 26rem, 100vw" : "(min-width: 768px) 44rem, 100vw"}
        className="h-auto w-full rounded-2xl border border-white/[0.08]"
      />
      <figcaption className="mt-3 text-[14px] text-muted">{shot.caption}</figcaption>
    </figure>
  );
}
