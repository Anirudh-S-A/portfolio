"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Lenis inertia smooth scrolling (adopted from the reference site's feel).
 * Native-scroll based (Lenis smooths the window scroller), so existing
 * scroll listeners keep working. Disabled entirely under reduced-motion.
 * Same-page anchor links are routed through lenis.scrollTo with a header
 * offset; cross-page anchors use native jumps. Nested scrollers (terminal,
 * palette list) opt out with `data-lenis-prevent`.
 */
export function SmoothScroll() {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.3,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      // Same-page anchors only: "#section" everywhere, "/#section" on the
      // homepage. (Nav links use "/#…" so they work from subpages too —
      // intercept those here, otherwise the native jump fights Lenis and
      // sections land cut off under the bar.)
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;
      const pathPart = href.slice(0, hashIndex);
      if (pathPart !== "" && pathPart !== window.location.pathname) return;
      const hash = href.slice(hashIndex);
      if (hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -88, duration: 1.2 });
      window.history.pushState(null, "", href);
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return null;
}
