/**
 * Motion-system constants (single source mirroring the CSS tokens in
 * globals.css). The approved solution (docs/MOTION_ARCHITECTURE.md) is a
 * CSS/WAAPI core driven by these tokens today; Motion for React may be
 * introduced selectively at the Phase 12 gate — components consume
 * variants/tokens, never magic numbers.
 */
export const motion = {
  duration: {
    instant: "var(--motion-instant)",
    fast: "var(--motion-fast)",
    base: "var(--motion-base)",
    slow: "var(--motion-slow)",
    slower: "var(--motion-slower)",
  },
  easing: {
    standard: "var(--ease-standard)",
    emphasized: "var(--ease-emphasized)",
    outExpo: "var(--ease-out-expo)",
    springSoft: "var(--ease-spring-soft)",
  },
  rise: {
    sm: "var(--rise-sm)",
    md: "var(--rise-md)",
    lg: "var(--rise-lg)",
  },
} as const;

/** Staggered entrance delay (ms) for the nth item (Phase 9: 80ms step, 480ms cap). */
export function staggerDelay(index: number, step = 80, cap = 480): number {
  return Math.min(Math.max(index, 0) * step, cap);
}

/** Clamp a number into [0, 1]. */
export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/**
 * Progress (0..1) of a tall pinned section being scrolled through:
 * 0 when its top reaches the viewport top, 1 when its bottom reaches
 * the viewport bottom. Pure — unit-tested.
 */
export function pinnedScrollProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number,
): number {
  const distance = rectHeight - viewportHeight;
  if (distance <= 0) return 0;
  return clamp01(-rectTop / distance);
}

/** True when the user asked the OS to reduce motion. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
