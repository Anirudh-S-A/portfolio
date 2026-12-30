"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/cn";

/**
 * Scroll-scrubbed primitives (Sprint 8 polish pass):
 * continuous, scroll-position-driven motion — distinct from one-shot
 * entrances. All rAF-throttled style writes (no React re-renders),
 * passive listeners, transform-only, disabled under reduced-motion.
 */

function useScrub(
  outerRef: React.RefObject<HTMLDivElement | null>,
  apply: (progress: number, velocityDeg: number) => void,
) {
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    if (reduced) {
      apply(1, 0);
      return;
    }
    let raf = 0;
    let prevTop = el.getBoundingClientRect().top;
    let velocity = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the element's top hits 90% of viewport height, 1 when its
      // centre passes viewport centre — a short, satisfying scrub window.
      const progress = Math.min(1, Math.max(0, (vh * 0.9 - rect.top) / (vh * 0.5)));
      // Velocity skew: smoothed scroll speed clamped — visuals lean into
      // fast scrolls and settle as scrolling slows (transform-only).
      const instant = Math.max(-6, Math.min(6, (prevTop - rect.top) * 0.03));
      velocity += (instant - velocity) * 0.35;
      prevTop = rect.top;
      apply(progress, velocity);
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
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
}

/** Heading hairline that draws itself as the heading scrolls into view. */
export function ScrollRule({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrub(ref, (p) => {
    if (ref.current) ref.current.style.transform = `scaleX(${p.toFixed(3)})`;
  });
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("h-px flex-1 origin-left bg-line-strong", className)}
      style={{ transform: "scaleX(0)" }}
    />
  );
}

/**
 * Parallax image interior: children (overscaled 1.15×) drift vertically
 * inside a clipped frame as it passes through the viewport — the classic
 * editorial scroll effect, transform-only. Content stays readable; the
 * frame itself never moves in layout.
 */
export function ParallaxInner({
  maxShift = 26,
  className,
  children,
}: {
  maxShift?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useScrub(outer, (p, skew) => {
    if (inner.current) {
      const shift = reduced ? 0 : (0.5 - p) * 2 * maxShift;
      inner.current.style.transform = `translateY(${shift.toFixed(1)}px) scale(1.15) skewY(${reduced ? 0 : skew.toFixed(2)}deg)`;
    }
  });

  return (
    <div ref={outer} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0 will-change-transform">
        {children}
      </div>
    </div>
  );
}
