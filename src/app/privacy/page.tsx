// DRAFT, NOT LEGAL ADVICE: the privacy notice was written by an AI agent and must be
// checked before the site goes public. Copy lives in src/content/legal.ts.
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
