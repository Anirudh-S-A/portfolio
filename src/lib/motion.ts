/**
 * Motion-system constants (single source mirroring the CSS tokens in
 * globals.css: --motion-fast/base/slow, --ease-standard/emphasized).
 * The approved animation solution is CSS transitions/keyframes driven by
 * these tokens — no animation library. Variants below are the reusable
 * building blocks every interactive component should compose from.
 */
export const motion = {
  duration: {
    fast: "var(--motion-fast)",
    base: "var(--motion-base)",
    slow: "var(--motion-slow)",
  },
  easing: {
    standard: "var(--ease-standard)",
    emphasized: "var(--ease-emphasized)",
  },
} as const;

/** Staggered entrance delay (ms) for the nth item, capped to stay snappy. */
export function staggerDelay(index: number, step = 90, cap = 450): number {
  return Math.min(index * step, cap);
}

/** True when the user asked the OS to reduce motion. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
