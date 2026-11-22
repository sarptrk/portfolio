// DRAFT, NOT LEGAL ADVICE: the Impressum text was written by an AI agent and must be
// checked before the site goes public. Copy lives in src/content/legal.ts.
import type { Metadata } from "next";
import { impressum } from "@/content/legal";
import { metadataCopy } from "@/content/ui";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: metadataCopy.impressumTitle,
  description: metadataCopy.impressumDescription,
};

export default function ImpressumPage() {
  return <LegalPage label={impressum.label} heading={impressum.heading} sections={impressum.sections} />;
}
