import Link from "next/link";
import { site } from "@/content/site";
import { nav } from "@/content/ui";
import { NavFrame } from "@/components/nav-frame";

// Top navigation: name on the left, three links on the right.
// It floats as a frosted layer so the page (and the 3D scene) scroll underneath.
// NavFrame (client) turns the layer light while the home page's light band is under it.
export function SiteNav() {
  return (
    <NavFrame>
      <a href="#content" className="skip-link">
        {nav.skipLink}
      </a>
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label={nav.homeLabel}
          className="pressable text-[15px] font-semibold tracking-[-0.01em]"
        >
          {site.name}
        </Link>
        <ul className="flex items-center gap-1 sm:gap-2">
          {nav.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="nav-link pressable rounded-full px-3 py-2 text-[14px]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </NavFrame>
  );
}
