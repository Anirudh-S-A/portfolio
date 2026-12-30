"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CommandPaletteTrigger } from "@/components/interactions/command-palette";
import { useActiveSection } from "@/hooks/use-active-section";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

/**
 * Floating top cluster (no bar): brand monogram top-left; a glass pill
 * top-right holding only the live section readout, search (⌘K), and the
 * theme switch. Primary navigation is the bottom dock (BottomDock).
 * A reading-progress hairline fills along the very top edge.
 */
const NAV_SECTION_IDS = navigation.map((item) => item.sectionId);

export function SiteHeader() {
  const activeId = useActiveSection(NAV_SECTION_IDS);
  const progressRef = useRef<HTMLDivElement>(null);

  /* Active section: deterministic scrollspy (see useActiveSection). */

  /* Scroll progress hairline */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const activeIndex = navigation.findIndex((item) => item.sectionId === activeId);
  const readout =
    activeIndex >= 0
      ? `${String(activeIndex + 1).padStart(2, "0")} — ${navigation[activeIndex]?.label}`
      : "00 — Top";

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-accent"
      />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between gap-3 p-3 sm:p-4">
        <Link
          href="/"
          aria-label={`${profile.name} — home`}
          className="group pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface/85 shadow-raised backdrop-blur-md transition-[background-color,transform] duration-(--motion-fast) ease-(--ease-standard) hover:bg-surface-raised active:scale-90"
        >
          <span
            aria-hidden="true"
            className="font-display text-small font-semibold transition-[color,transform] duration-(--motion-base) ease-(--ease-spring-soft) group-hover:scale-110 group-hover:text-accent-strong"
          >
            {profile.initials}
          </span>
        </Link>

        <div className="pointer-events-auto flex h-12 items-center gap-1 rounded-full border border-line bg-surface/85 px-2 shadow-raised backdrop-blur-md sm:px-2.5">
          <p aria-hidden="true" className="hidden h-6 items-center pr-1 pl-2 md:flex">
            <span
              key={readout}
              className="animate-enter font-mono text-caption tracking-[0.18em] whitespace-nowrap text-faint uppercase tabular-nums"
            >
              {readout}
            </span>
          </p>
          <span aria-hidden="true" className="hidden h-6 w-px bg-line md:block" />
          <CommandPaletteTrigger />
          <ThemeToggle />
        </div>
      </header>
    </>
  );
}
