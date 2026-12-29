"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Scroll-reveal wrapper. Fades/rises once when it enters the viewport
 * (IntersectionObserver); stagger siblings with `delay` in ms.
 * No-JS and reduced-motion visitors see content immediately — see the
 * .reveal rules in globals.css (hidden state requires html.js).
 */
export function Reveal({
  delay = 0,
  className,
  children,
  style,
  ...props
}: { delay?: number } & React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    // Safety net: never leave content hidden if the observer callback is
    // delayed (throttled tab, unusual viewport) — reveal after a grace period.
    const fallback = window.setTimeout(() => el.classList.add("is-visible"), 2500);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", className)}
      style={
        { ...style, ...(delay ? { "--reveal-delay": `${delay}ms` } : {}) } as React.CSSProperties
      }
      {...props}
    >
      {children}
    </div>
  );
}
