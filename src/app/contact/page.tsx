import type { Metadata } from "next";
import { ContactBlock } from "@/components/contact-block";
import { ContactForm } from "@/components/contact-form";
import { metadataCopy } from "@/content/ui";

export const metadata: Metadata = {
  title: metadataCopy.contactTitle,
  description: metadataCopy.contactDescription,
};

export default function ContactPage() {
  return (
    // Dark like the rest of the site; a full light page between the dark nav and footer was too loud.
    <main className="relative isolate flex min-h-[80svh] items-center overflow-hidden pt-28 pb-24 md:pt-36">
      {/* A soft light from above, behind the heading, so the page isn't flat black. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_22%_0%,rgb(255_255_255/0.07),transparent)]"
      />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <ContactBlock headingLevel="h1" />
        <ContactForm />
      </div>
    </main>
  );
}
