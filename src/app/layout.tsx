import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sarp Türker",
  description: "Portfolio of Sarp Türker.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
