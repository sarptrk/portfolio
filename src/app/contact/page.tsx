import type { Metadata } from "next";
import { ContactBlock } from "@/components/contact-block";
import { metadataCopy } from "@/content/ui";

export const metadata: Metadata = {
  title: metadataCopy.contactTitle,
  description: metadataCopy.contactDescription,
};

export default function ContactPage() {
  return (
    <main className="flex min-h-[80svh] items-center bg-paper pt-28 pb-24 text-ink-dark md:pt-36">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <ContactBlock headingLevel="h1" />
      </div>
    </main>
  );
}
