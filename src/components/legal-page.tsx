import type { LegalParagraph, LegalSection } from "@/content/legal";

// Shared layout for /impressum and /privacy: a heading, then numbered-free plain sections.
// Placeholders (missing facts) render as dashed boxes so nobody mistakes them for final text.
export function LegalPage({
  label,
  heading,
  intro,
  sections,
  footnote,
}: {
  label: string;
  heading: string;
  intro?: string;
  sections: LegalSection[];
  footnote?: LegalParagraph;
}) {
  return (
    <main className="pt-28 pb-24 md:pt-36">
      <article className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <p className="type-label text-muted">{label}</p>
        <h1 className="type-title mt-5">{heading}</h1>
        {intro && <p className="mt-8 text-lg leading-relaxed text-ink/90">{intro}</p>}

        {sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="text-xl font-semibold tracking-[-0.015em]">{section.heading}</h2>
            <div className="mt-4 flex flex-col gap-3 leading-relaxed text-muted">
              {section.paragraphs.map((paragraph, i) => (
                <Paragraph key={i} paragraph={paragraph} />
              ))}
            </div>
          </section>
        ))}

        {footnote && (
          <div className="mt-14 text-[14px] text-muted">
            <Paragraph paragraph={footnote} />
          </div>
        )}
      </article>
    </main>
  );
}

function Paragraph({ paragraph }: { paragraph: LegalParagraph }) {
  if (typeof paragraph === "string") return <p>{paragraph}</p>;
  return (
    <p className="rounded-lg border border-dashed border-white/25 bg-surface px-4 py-3 font-mono text-[13px] text-ink/85">
      {paragraph.placeholder}
    </p>
  );
}
