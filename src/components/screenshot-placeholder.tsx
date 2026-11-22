import { projectPage } from "@/content/ui";

// A clearly marked empty frame where a real screenshot will go later.
// No fake screenshots, no AI images, no stock photos.
export function ScreenshotPlaceholder({
  projectTitle,
  aspect = "aspect-video",
}: {
  projectTitle: string;
  aspect?: string;
}) {
  return (
    <figure
      className={`${aspect} flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-surface p-6 text-center`}
    >
      <span className="type-label text-muted">
        {projectPage.placeholderLabel} · {projectTitle}
      </span>
      <figcaption className="max-w-[22rem] text-[13px] leading-relaxed text-muted">
        {projectPage.placeholderNote}
      </figcaption>
    </figure>
  );
}
