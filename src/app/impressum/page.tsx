// The Impressum text was drafted by an AI agent and approved by Sarp (confirmed 2026-12-03; not legal advice).
// Copy lives in src/content/legal.ts.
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
