"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Subtle scroll parallax: translates children by `factor` × the element's
 * distance from the viewport centre (small values only, e.g. ±0.06).
 * rAF-throttled, passive scrolling, disabled entirely under
 * prefers-reduced-motion. Use sparingly — one moment per page, not airmail.
 */
export function Parallax({
  factor = 0.05,
  axis = "y",
  className,
  children,
}: {
  factor?: number;
  /** "x" drifts horizontally as vertical scroll moves the element through the viewport (ghost words, motifs). */
  axis?: "x" | "y";
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const centreOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform =
        axis === "x"
          ? `translateX(${(-centreOffset * factor).toFixed(1)}px)`
          : `translateY(${(-centreOffset * factor).toFixed(1)}px)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.style.transform = "";
    };
  }, [factor, axis]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
