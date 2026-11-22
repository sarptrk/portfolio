import Link from "next/link";
import { footer } from "@/content/ui";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-graphite">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {footer.copyright}
          <span aria-hidden="true"> · </span>
          <span>{footer.builtWith}</span>
        </p>
        <ul className="flex gap-5">
          {footer.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-link hover:text-ink">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
