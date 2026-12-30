"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/cn";

/**
 * Brief branded intro loader (reference-site pattern, tamed):
 * - Renders only after mount (JS-only overlay) — no-JS visitors never see it.
 * - Progress eases toward 90% while assets load, completes on window load,
 *   hard-capped so the page is never gated longer than ~1.1s.
 * - Skipped entirely under reduced-motion.
 * Content underneath is SSR'd and readable the moment it fades.
 */
const emptySubscribe = () => () => {};

export function IntroLoader() {
  const reducedMotion = usePrefersReducedMotion();
  // "mounted" via external store: false during SSR/hydration, true after —
  // so no-JS never renders the overlay and hydration stays clean.
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    let loaded = document.readyState === "complete";
    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener("load", onLoad);

    const started = Date.now();
    // Safety: hero choreography gate opens no later than 1.6s regardless.
    const safety = window.setTimeout(
      () => document.documentElement.classList.add("hero-ready"),
      1600,
    );
    const tick = window.setInterval(() => {
      const elapsed = Date.now() - started;
      setProgress((current) => {
        if (loaded || elapsed > 900) {
          return Math.min(100, current + 18);
        }
        // Ease toward 90 while waiting for load.
        return Math.min(90, current + Math.max(2, (90 - current) * 0.12));
      });
    }, 60);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(safety);
      window.removeEventListener("load", onLoad);
      html.style.overflow = previousOverflow;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (progress < 100) return;
    // Open the hero gate as the loader starts fading, so kinetic type and
    // hero reveals play in front of the visitor, not behind the overlay.
    document.documentElement.classList.add("hero-ready");
    const fadeTimer = window.setTimeout(() => setLeaving(true), 120);
    const goneTimer = window.setTimeout(() => {
      setGone(true);
      document.documentElement.style.overflow = "";
    }, 480);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(goneTimer);
    };
  }, [progress]);

  if (reducedMotion || !mounted || gone) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-background transition-opacity duration-(--motion-base) ease-(--ease-standard)",
        leaving ? "pointer-events-none opacity-0" : "opacity-100",
      )}
    >
      <div className="h-[3px] w-56 overflow-hidden rounded-full bg-line">
        <div
          className="h-full bg-accent transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="font-mono text-label tracking-[0.3em] text-muted uppercase">
        Loading · {Math.round(progress)}%
      </p>
    </div>
  );
}
