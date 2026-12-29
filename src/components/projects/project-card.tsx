"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { ProjectVisual } from "./project-visual";
import { TechTagLink } from "./tech-tag";

const MAX_VISIBLE_TECH = 3;

/**
 * Reusable project card for explorer results and related recommendations.
 * The whole card is not a link (nested interactive content); the title
 * links to the case study and external links sit in the footer.
 */
export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  const [expanded, setExpanded] = useState(false);
  const visibleTech = project.technologies.slice(0, MAX_VISIBLE_TECH);
  const extraTech = project.technologies.length - visibleTech.length;
  const factsId = `project-facts-${project.slug}`;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface",
        "transition-[transform,box-shadow,border-color,background-color] duration-(--motion-base) ease-(--ease-standard)",
        "hover:-translate-y-1 hover:border-line-strong hover:bg-surface-raised hover:shadow-overlay",
        className,
      )}
    >
      <ProjectVisual
        media={
          project.thumbnail ?? {
            alt: `${project.title} thumbnail`,
            caption: project.title,
            pattern: project.pattern,
          }
        }
        label={project.title}
        className="aspect-[16/9] rounded-none border-0 border-b"
      />

      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-caption tracking-[0.14em] text-faint uppercase">
          <span className="text-accent-strong">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.yearLabel ?? project.year}</span>
          {project.status === "example" ? (
            <>
              <span aria-hidden="true">·</span>
              <span>Template</span>
            </>
          ) : null}
        </p>

        <h3 className="mt-3 font-display text-h3 font-medium text-foreground">
          <a
            href={`/projects/${project.slug}`}
            className="underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent-strong hover:underline hover:decoration-accent"
          >
            {project.title}
          </a>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-body text-muted">{project.summary}</p>

        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <li key={tech}>
              <TechTagLink tech={tech} className="px-2.5 py-0.5" />
            </li>
          ))}
          {extraTech > 0 ? (
            <li>
              <Badge className="px-2.5 py-0.5">+{extraTech} more</Badge>
            </li>
          ) : null}
        </ul>

        {/* Expandable quick facts (keyboard-operable, touch-friendly) */}
        <div
          id={factsId}
          className={cn(
            "grid transition-[grid-template-rows] duration-(--motion-base) ease-(--ease-standard)",
            expanded ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-small">
              <div>
                <dt className="font-mono text-label tracking-[0.14em] text-faint uppercase">
                  Role
                </dt>
                <dd className="mt-1 text-foreground">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-label tracking-[0.14em] text-faint uppercase">
                  Category
                </dt>
                <dd className="mt-1 text-foreground">{project.category}</dd>
              </div>
              <div className="col-span-2">
                <dt className="font-mono text-label tracking-[0.14em] text-faint uppercase">
                  Stack
                </dt>
                <dd className="mt-1 text-foreground">{project.technologies.join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={factsId}
            onClick={() => setExpanded((value) => !value)}
            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-label tracking-[0.14em] text-muted uppercase transition-colors duration-(--motion-fast) hover:text-accent-strong"
          >
            Quick facts
            <span
              aria-hidden="true"
              className={cn(
                "inline-block transition-transform duration-(--motion-base) ease-(--ease-spring-soft)",
                expanded && "rotate-45",
              )}
            >
              +
            </span>
          </button>
          <a
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-medium text-accent-strong underline decoration-accent/40 underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent hover:decoration-accent"
          >
            Read case study
            <span
              aria-hidden="true"
              className="transition-transform duration-(--motion-fast) group-hover:translate-x-0.5"
            >
              →
            </span>
          </a>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small font-medium text-muted underline-offset-4 transition-colors duration-(--motion-fast) hover:text-foreground hover:underline"
            >
              GitHub <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small font-medium text-muted underline-offset-4 transition-colors duration-(--motion-fast) hover:text-foreground hover:underline"
            >
              Live demo <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
