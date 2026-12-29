"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { projectCategories, projectTechnologies, type Project } from "@/data/projects";
import { filterProjects, type ProjectSort } from "@/lib/project-filter";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TiltCard } from "@/components/ui/tilt-card";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./project-card";

type SortKey = ProjectSort;

const sortOptions: Array<{ value: SortKey; label: string }> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" },
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-11 items-center rounded-full border px-4 font-mono text-caption tracking-[0.1em] uppercase",
        "transition-[background-color,color,border-color] duration-(--motion-fast) ease-(--ease-standard)",
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-line-strong bg-surface text-muted hover:bg-surface-raised hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

/**
 * Client-side project explorer: full-text search, category filter,
 * technology filter, and sorting over the (small, static) project list.
 * Live result counts are announced via aria-live; the empty state offers
 * a one-click reset. No network requests — filtering is instant.
 */
export function ProjectExplorer({
  allProjects,
  initialTech,
  initialCategory,
}: {
  allProjects: Project[];
  /** Pre-filter from ?tech= (e.g. interactive technology tags). */
  initialTech?: string;
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(() =>
    initialCategory && projectCategories.includes(initialCategory) ? initialCategory : "All",
  );
  const [tech, setTech] = useState(() =>
    initialTech && projectTechnologies.includes(initialTech) ? initialTech : "All",
  );
  const [sort, setSort] = useState<SortKey>("newest");

  const results = useMemo(
    () => filterProjects(allProjects, { query, category, tech, sort }),
    [allProjects, query, category, tech, sort],
  );

  const hasActiveFilters =
    query.trim() !== "" || category !== "All" || tech !== "All" || sort !== "newest";
  const reset = () => {
    setQuery("");
    setCategory("All");
    setTech("All");
    setSort("newest");
  };

  if (allProjects.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
        <p className="font-display text-h3 font-medium">No projects published yet.</p>
        <p className="mx-auto mt-2 max-w-prose text-body text-muted">
          Verified projects will appear here as they are added to{" "}
          <code className="font-mono text-small">src/data/projects.ts</code>.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-6 rounded-lg border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="w-full max-w-md">
            <label
              htmlFor="project-search"
              className="font-mono text-label tracking-[0.14em] text-muted uppercase"
            >
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title, technology, keyword…"
              autoComplete="off"
              className="mt-2 h-11 w-full rounded-md border border-line-strong bg-background px-4 text-body text-foreground placeholder:text-faint"
            />
          </div>
          <div>
            <label
              htmlFor="project-sort"
              className="font-mono text-label tracking-[0.14em] text-muted uppercase"
            >
              Sort by
            </label>
            <select
              id="project-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="mt-2 h-11 w-full rounded-md border border-line-strong bg-background px-3 text-body text-foreground md:w-48"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset>
          <legend className="font-mono text-label tracking-[0.14em] text-muted uppercase">
            Category
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {["All", ...projectCategories].map((c) => (
              <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
                {c}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-mono text-label tracking-[0.14em] text-muted uppercase">
            Technology
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {["All", ...projectTechnologies].map((t) => (
              <Chip key={t} active={tech === t} onClick={() => setTech(t)}>
                {t}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Result count (announced) */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
        <p className="font-mono text-small text-muted">
          Showing <span className="text-foreground">{results.length}</span> of {allProjects.length}{" "}
          projects
          {category !== "All" ? (
            <>
              {" "}
              in <span className="text-accent-strong">{category}</span>
            </>
          ) : null}
          {tech !== "All" ? (
            <>
              {" "}
              using <span className="text-accent-strong">{tech}</span>
            </>
          ) : null}
          {query.trim() ? (
            <>
              {" "}
              matching “<span className="text-accent-strong">{query.trim()}</span>”
            </>
          ) : null}
        </p>
        {hasActiveFilters ? (
          <Button type="button" variant="ghost" size="sm" onClick={reset}>
            Clear all filters
          </Button>
        ) : null}
      </div>

      {/* Results / empty state */}
      {results.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Project results">
          {results.map((project, i) => (
            <li key={project.slug} className={cn(i === 0 && results.length > 1 && "lg:col-span-2")}>
              <Reveal delay={Math.min(i, 5) * 70} className="h-full">
                <TiltCard className="h-full">
                  <SpotlightCard className="h-full rounded-lg">
                    <ProjectCard project={project} className="h-full" />
                  </SpotlightCard>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-lg border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
          <p aria-hidden="true" className="font-display text-h2 font-light text-accent-strong">
            ∅
          </p>
          <h3 className="mt-3 font-display text-h3 font-medium">
            No projects match those filters.
          </h3>
          <p className="mx-auto mt-2 max-w-prose text-body text-muted">
            Try a broader search term, or clear the filters to see the full index again.
          </p>
          <div className="mt-6 flex justify-center">
            <Button type="button" onClick={reset}>
              Reset search &amp; filters
            </Button>
          </div>
          <p className="mt-6">
            <Badge variant="outline">Empty state</Badge>
          </p>
        </div>
      )}
    </div>
  );
}
