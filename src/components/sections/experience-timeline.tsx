"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/reveal";
import { useInView } from "@/hooks/use-in-view";
import { experience, type ExperienceEntry } from "@/data/experience";
import { cn } from "@/lib/cn";

/**
 * Animated experience timeline (Phase 11).
 * - Rail fill grows with scroll progress through the list (transform
 *   scaleY only, rAF-throttled, direct style writes — no re-renders).
 * - Each entry activates its dot in the accent colour via useInView.
 * - Period labels are sticky on desktop (top offset clears the header),
 *   stacked above entries on mobile.
 * Reduced motion: fill/dots render static via CSS (RM kill-switch) and
 * the scroll listener still only writes transforms.
 */
function TimelineEntry({ entry, index }: { entry: ExperienceEntry; index: number }) {
  const { ref, inView } = useInView<HTMLLIElement>({
    threshold: 0.35,
    rootMargin: "0px 0px -20% 0px",
  });

  return (
    <li
      ref={ref}
      className="group/entry relative grid gap-2 pb-9 last:pb-2 lg:grid-cols-[11rem_1fr] lg:gap-0"
    >
      <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase lg:sticky lg:top-28 lg:self-start lg:pr-10 lg:text-right">
        {entry.period}
      </p>

      <div className="relative pl-8 sm:pl-12">
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-2 -left-[7px] h-3.5 w-3.5 rounded-full border-2 border-background transition-[background-color,scale] duration-(--motion-base) ease-(--ease-spring-soft)",
            inView
              ? "scale-110 bg-accent shadow-raised group-hover/entry:scale-125"
              : "bg-line-strong",
          )}
        />
        <Reveal variant="rise-3d" delay={index * 40}>
          <h3 className="font-display text-h3 font-medium text-foreground transition-[color,transform] duration-(--motion-base) ease-(--ease-standard) group-hover/entry:translate-x-1 group-hover/entry:text-accent-strong">
            {entry.role}
            <span className="text-muted"> · {entry.organisation}</span>
          </h3>
          <p className="mt-2 max-w-prose text-body text-muted">{entry.summary}</p>
          <ul className="mt-3 flex max-w-prose flex-col gap-1.5">
            {entry.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-small text-muted transition-transform duration-(--motion-base) ease-(--ease-standard) group-hover/entry:translate-x-0.5"
              >
                <span aria-hidden="true" className="mt-0.5 text-accent-strong">
                  —
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </li>
  );
}

export function ExperienceTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const list = listRef.current;
      const fill = fillRef.current;
      if (!list || !fill) return;
      const rect = list.getBoundingClientRect();
      const centre = window.innerHeight * 0.55;
      const progress = Math.min(1, Math.max(0, (centre - rect.top) / rect.height));
      fill.style.transform = `scaleY(${progress.toFixed(3)})`;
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
  }, []);

  return (
    <ol ref={listRef} className="relative mt-14 ml-2 lg:ml-0">
      {/* Rail + scroll-progress fill (aligned to the content column edge) */}
      <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-px bg-line lg:left-44" />
      <div
        ref={fillRef}
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-0 w-px origin-top bg-accent lg:left-44"
        style={{ transform: "scaleY(0)" }}
      />
      {experience.map((entry, i) => (
        <TimelineEntry key={entry.role} entry={entry} index={i} />
      ))}
    </ol>
  );
}
