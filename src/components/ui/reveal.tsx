"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/cn";

export type RevealVariant = "fade-up" | "fade" | "slide-left" | "clip" | "scale" | "rise-3d";

/**
 * Scroll-reveal wrapper (Phase 9: variants + shared useInView core).
 * Fades/rises once when it enters the viewport; stagger siblings via
 * `StaggerGroup`/`StaggerItem` or an explicit `delay` in ms.
 * Variant mapping lives in globals.css (.reveal[data-variant=…]):
 * fade-up = rise-md, slide-left = −rise-md on X, scale = 0.96→1,
 * clip = 1.06→1 over --motion-slower (image reveals), fade = opacity only.
 * No-JS and reduced-motion visitors see content immediately — the hidden
 * state requires html.js (see globals.css). No timed fallback: content
 * below the fold reveals only when scrolled into view (useInView).
 */
export function Reveal({
  variant = "fade-up",
  delay = 0,
  className,
  children,
  style,
  ...props
}: { variant?: RevealVariant; delay?: number } & React.HTMLAttributes<HTMLDivElement>) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-variant={variant}
      className={cn("reveal", inView && "is-visible", className)}
      style={
        { ...style, ...(delay ? { "--reveal-delay": `${delay}ms` } : {}) } as React.CSSProperties
      }
      {...props}
    >
      {children}
    </div>
  );
}
