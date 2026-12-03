// The privacy notice was drafted by an AI agent and approved by Sarp on 2026-12-03 (not legal advice).
// Copy lives in src/content/legal.ts.
import type { Metadata } from "next";
import { privacy } from "@/content/legal";
import { metadataCopy } from "@/content/ui";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: metadataCopy.privacyTitle,
  description: metadataCopy.privacyDescription,
};

export default function PrivacyPage() {
  return (
    <LegalPage
      label={privacy.label}
      heading={privacy.heading}
      intro={privacy.intro}
      sections={privacy.sections}
      footnote={privacy.updated}
    />
  );
}
