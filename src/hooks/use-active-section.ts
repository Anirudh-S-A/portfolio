"use client";

import { useEffect, useState } from "react";
import { activeSectionIndex } from "@/lib/active-section";

/**
 * Scrollspy hook: returns the id of the last section whose top has
 * passed 35% of the viewport height, or null above the first section.
 * Recomputed from live geometry on scroll/resize (rAF-throttled) —
 * deterministic at rest, unlike IO entry ordering during animated scrolls.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    const list = key ? key.split(",") : [];
    let raf = 0;
    const update = () => {
      const thresholdY = window.innerHeight * 0.35;
      const tops = list.map(
        (id) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity,
      );
      const index = activeSectionIndex(tops, thresholdY);
      setActiveId(index >= 0 ? (list[index] ?? null) : null);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key]);

  return activeId;
}
