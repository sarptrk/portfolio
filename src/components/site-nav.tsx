import Link from "next/link";
import { site } from "@/content/site";
import { nav } from "@/content/ui";

// Top navigation: name on the left, four links on the right.
// It floats as a frosted layer so the page (and the 3D scene) scroll underneath.
export function SiteNav() {
  return (
    <header className="nav-material fixed inset-x-0 top-0 z-50 border-b">
      <a href="#content" className="skip-link">
        {nav.skipLink}
      </a>
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label={nav.homeLabel}
          className="pressable whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em]"
        >
          {site.name}
        </Link>
        {/* Four links fit next to the name at 390 px only with tighter padding and type on phones. */}
        <ul className="flex items-center sm:gap-2">
          {nav.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="nav-link pressable rounded-full px-2 py-2 text-[13px] sm:px-3 sm:text-[14px]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
