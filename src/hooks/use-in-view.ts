"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Shared IntersectionObserver core (extracted from Reveal in Phase 9).
 * Fires once when the element enters the viewport band, then disconnects
 * and never re-hides content.
 *
 * Deliberately NO timed fallback: an earlier version revealed every
 * element 2.5s after mount, which silently disabled scroll reveals for
 * anything below the fold (slow scrollers saw a pre-rendered page).
 * Browsers without IntersectionObserver get a rect-check on scroll.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(options?: {
  threshold?: number;
  rootMargin?: string;
}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const threshold = options?.threshold ?? 0.08;
  const rootMargin = options?.rootMargin ?? "0px 0px -8% 0px";

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setInView(true);
              observer.disconnect();
            }
          }
        },
        { threshold, rootMargin },
      );
      observer.observe(el);
      return () => observer.disconnect();
    }

    // Legacy fallback: reveal when the element's top crosses 92% of the viewport.
    let raf = 0;
    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) setInView(true);
    };
    const onScrollOrResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [threshold, rootMargin, inView]);

  return { ref, inView };
}
