import type { Metadata } from "next";
import Link from "next/link";
import { metadataCopy, notFoundPage } from "@/content/ui";
import { UnpluggedCable } from "@/components/unplugged-cable";

export const metadata: Metadata = {
  title: metadataCopy.notFoundTitle,
};

// Shown for any unknown URL and when notFound() is called (e.g. /work/unknown-slug).
export default function NotFound() {
  return (
    <main className="flex min-h-[85svh] items-center pt-28 pb-20 md:pt-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <UnpluggedCable className="w-full max-w-[40rem]" />
        <p className="type-label mt-12 text-muted">{notFoundPage.label}</p>
        <h1 className="type-title mt-4 max-w-[36rem] text-balance">{notFoundPage.heading}</h1>
        <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-muted">{notFoundPage.text}</p>
        <Link
          href="/"
          className="pressable mt-10 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[15px] hover:border-white/40 hover:bg-white/[0.04]"
        >
          <span aria-hidden="true">←</span>
          {notFoundPage.homeLink}
        </Link>
      </div>
    </main>
  );
}
