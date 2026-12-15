"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * "Get in Touch" and the other section links put #contact in the address, and
 * a later refresh would jump back to that section. The browser has already set
 * off for the section by the time `hashchange` fires, so take it out again.
 * An address that still has one when the page is refreshed is handled by the
 * script in layout.tsx.
 */
export function ClearSectionHash() {
  const pathname = usePathname();

  useEffect(() => {
    // Next.js keeps its page record in history.state, and does a full reload
    // on Back or Forward to an entry without one, so carry it over.
    const state = window.history.state;
    const clear = () => {
      if (!window.location.hash) return;
      window.history.replaceState(
        state,
        "",
        window.location.pathname + window.location.search
      );
    };

    window.addEventListener("hashchange", clear);
    return () => window.removeEventListener("hashchange", clear);
  }, [pathname]);

  return null;
}
