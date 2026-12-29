"use client";

import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { ArrowLink } from "@/components/ui/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import { TechTagLink } from "@/components/projects/tech-tag";
import type { Project } from "@/data/projects";
import { pinnedScrollProgress } from "@/lib/motion";

/**
 * Pinned horizontal work track (reference-site signature pattern).
 *
 * Desktop (lg+): the stage sticks to the viewport while vertical scroll
 * translates the track horizontally — progress from pinnedScrollProgress,
 * transform-only writes, measured distance. Mobile/short/reduced-motion:
 * the RM/short CSS in globals.css collapses this to a static vertical
 * stack (same DOM, same reading order).
 */
export function HorizontalWorkTrack({ featured }: { featured: Project[] }) {
  const pinnedRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const pinned = pinnedRef.current;
      const stage = stageRef.current;
      const track = trackRef.current;
      if (!pinned || !track) return;
      if (window.innerWidth < 1024) {
        track.style.transform = "";
        if (hintRef.current) hintRef.current.style.display = "";
        pinned.style.height = "";
        if (stage) {
          stage.style.position = "";
          stage.style.height = "";
          stage.style.overflow = "";
        }
        if (barRef.current) barRef.current.style.transform = "scaleX(0)";
        return;
      }
      const distance = Math.max(0, track.scrollWidth - pinned.clientWidth);
      if (distance <= 0) {
        // Everything already fits on screen: don't pin for 1.4 viewports
        // of dead scroll — collapse to a static row.
        pinned.style.height = "auto";
        if (stage) {
          stage.style.position = "static";
          stage.style.height = "auto";
          stage.style.overflow = "visible";
        }
        track.style.transform = "";
        if (barRef.current) barRef.current.style.transform = "scaleX(0)";
        if (hintRef.current) hintRef.current.style.display = "none";
        return;
      }
      if (hintRef.current) hintRef.current.style.display = "";
      pinned.style.height = "";
      if (stage) {
        stage.style.position = "";
        stage.style.height = "";
        stage.style.overflow = "";
      }
      const rect = pinned.getBoundingClientRect();
      const progress = pinnedScrollProgress(rect.top, rect.height, window.innerHeight);
      track.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress.toFixed(3)})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onScroll) : null;
    if (trackRef.current && ro) ro.observe(trackRef.current);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro?.disconnect();
    };
  }, []);

  return (
    <div ref={pinnedRef} className="work-pinned lg:h-[240vh]">
      <div
        ref={stageRef}
        className="work-stage lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden"
      >
        <ol
          ref={trackRef}
          aria-label="Featured projects"
          className="work-track flex flex-col gap-10 will-change-transform lg:flex-row lg:gap-8 lg:pl-[max(1.25rem,calc(50vw-270px))] lg:pr-12"
        >
          {featured.map((project, i) => {
            const numeral = String(i + 1).padStart(2, "0");
            return (
              <li key={project.slug} className="w-full shrink-0 lg:w-[min(56vw,540px)]">
                <article className="group flex h-full flex-col">
                  <a
                    href={`/projects/${project.slug}`}
                    aria-label={`Read the ${project.title} case study`}
                    className="block"
                    tabIndex={-1}
                  >
                    <ProjectVisual
                      parallax
                      media={
                        project.thumbnail ?? {
                          alt: project.title,
                          caption: `${project.title} — visual placeholder`,
                          pattern: project.pattern,
                        }
                      }
                      label={project.title}
                      indexLabel={numeral}
                      className="animated-border aspect-[16/10] w-full transition-[border-color,box-shadow] duration-(--motion-base) group-hover:border-line-strong group-hover:shadow-raised"
                    />
                  </a>
                  <p className="mt-6 flex flex-wrap items-center gap-3 font-mono text-label tracking-[0.14em] uppercase">
                    <span className="text-accent-strong">
                      {numeral} — {project.category}
                    </span>
                    {project.status === "example" ? <Badge variant="accent">Template</Badge> : null}
                  </p>
                  <h3 className="mt-3 font-display text-h2 font-medium text-foreground">
                    <a
                      href={`/projects/${project.slug}`}
                      className="underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent-strong hover:underline hover:decoration-accent"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p className="mt-3 line-clamp-3 text-body-lg text-muted">{project.summary}</p>
                  <p className="mt-3 text-body text-muted">
                    <span className="font-mono text-label tracking-[0.14em] text-faint uppercase">
                      Role ·{" "}
                    </span>
                    {project.role}
                  </p>
                  <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li key={tech}>
                        <TechTagLink tech={tech} />
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <ArrowLink href={`/projects/${project.slug}`}>Read case study</ArrowLink>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <div ref={hintRef} aria-hidden="true" className="mx-auto mt-10 hidden w-56 lg:block">
          <div className="h-px w-full bg-line">
            <div
              ref={barRef}
              className="h-full origin-left bg-accent"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <p className="mt-3 text-center font-mono text-caption tracking-[0.14em] text-faint uppercase">
            Keep scrolling →
          </p>
        </div>
      </div>
    </div>
  );
}
