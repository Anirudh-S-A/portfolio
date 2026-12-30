"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export type CaseSectionLink = { id: string; label: string };

/**
 * Scrollspy dot rail for case studies (desktop xl+): fixed vertical dots
 * tracking the active case section, expanding to a pill when active,
 * with hover/focus labels. Anchor jumps use the global Lenis handler
 * (same-page #cs-* links) with section scroll-margin clearing the header.
 */
export function CaseStudyRailNav({ sections }: { sections: CaseSectionLink[] }) {
  const [activeId, setActiveId] = useState<string | null>(sections[0]?.id ?? null);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0 || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  if (sections.length < 2) return null;

  return (
    <nav
      aria-label="Case study sections"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-center gap-1 xl:flex"
    >
      {sections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={`Go to ${section.label}`}
            aria-current={isActive ? "true" : undefined}
            className="group relative flex h-11 w-11 items-center justify-center"
          >
            <span
              aria-hidden="true"
              className={cn(
                "block rounded-full transition-[width,height,background-color] duration-(--motion-base) ease-(--ease-standard)",
                isActive ? "h-7 w-2 bg-accent" : "h-2 w-2 bg-line-strong group-hover:bg-foreground",
              )}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-full mr-2 -translate-y-1/2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-caption whitespace-nowrap text-foreground opacity-0 shadow-raised transition-[opacity,transform] duration-(--motion-fast) ease-(--ease-standard) group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:translate-x-0 translate-x-1"
            >
              {section.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
