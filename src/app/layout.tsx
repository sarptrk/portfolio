import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/content/site";
import { metadataCopy } from "@/content/ui";
import "./globals.css";

// Default metadata for every page. Pages set their own `title`, which the template wraps.
export const metadata: Metadata = {
  title: {
    default: metadataCopy.siteTitle,
    template: `%s · ${site.name}`,
  },
  description: metadataCopy.siteDescription,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: metadataCopy.siteTitle,
    description: metadataCopy.siteDescription,
    locale: "en",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The font classes only define CSS variables; globals.css turns them into font families.
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="flex min-h-svh flex-col bg-graphite text-ink">
        <SiteNav />
        <div id="content" className="flex-1">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
