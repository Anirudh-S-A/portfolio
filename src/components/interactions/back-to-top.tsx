"use client";

import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion";

const SHOW_AFTER_PX = 640;

/**
 * Floating back-to-top button: appears after scrolling, honours
 * reduced-motion (instant jump instead of smooth scroll).
 */
export function BackToTop() {
  const visible = useScrolledPast(SHOW_AFTER_PX);

  const onClick = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "group/tooltip fixed right-4 bottom-24 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface font-mono text-body shadow-raised sm:right-5 sm:bottom-24",
        "transition-[opacity,transform,background-color] duration-(--motion-base) ease-(--ease-standard) hover:bg-surface-raised hover:text-accent-strong",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <span aria-hidden="true">↑</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-[calc(100%+8px)] rounded-md border border-line-strong bg-surface-raised px-2.5 py-1.5 font-mono text-caption whitespace-nowrap text-foreground opacity-0 shadow-raised transition-[opacity,transform] duration-(--motion-fast) ease-(--ease-standard) group-hover/tooltip:opacity-100 group-focus-visible/tooltip:opacity-100"
      >
        Back to top
      </span>
    </button>
  );
}
