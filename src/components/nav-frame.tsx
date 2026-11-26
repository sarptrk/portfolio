"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// The nav's frosted bar. While a light section (data-surface="light", the about + contact band on the
// home page) is under the nav, it turns into a light frost with dark text, so it doesn't sit on the
// paper as a muddy dark bar. Styles: .nav-material in globals.css.
export function NavFrame({ children }: { children: React.ReactNode }) {
  const [onLight, setOnLight] = useState(false);
  const pathname = usePathname(); // check again after every page change

  useEffect(() => {
    const NAV_MIDDLE = 28; // the nav is 56 px tall: look at what sits under its middle line
    let frame = 0;

    function check() {
      frame = 0;
      let lightUnderNav = false;
      document.querySelectorAll("[data-surface='light']").forEach((section) => {
        const box = section.getBoundingClientRect();
        if (box.top <= NAV_MIDDLE && box.bottom >= NAV_MIDDLE) lightUnderNav = true;
      });
      setOnLight(lightUnderNav);
    }

    // Scroll fires many times per frame; check at most once per frame.
    function scheduleCheck() {
      if (frame === 0) frame = requestAnimationFrame(check);
    }

    check();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck);
    return () => {
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <header data-on-light={onLight} className="nav-material fixed inset-x-0 top-0 z-50 border-b">
      {children}
    </header>
  );
}
