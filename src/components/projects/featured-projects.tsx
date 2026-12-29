import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { ProjectVisual } from "./project-visual";

/**
 * Featured projects for the /projects landing: wide editorial rows —
 * visual left/right alternating, title linked to the case study.
 */
export function FeaturedProjects({ featured }: { featured: Project[] }) {
  if (featured.length === 0) return null;

  return (
    <div>
      {featured.map((project, i) => {
        const flipped = i % 2 === 1;
        const numeral = String(i + 1).padStart(2, "0");
        return (
          <Reveal key={project.slug}>
            <article className="group grid items-center gap-8 border-t border-line py-12 first:border-t-0 lg:grid-cols-12 lg:gap-12">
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
                className={cn(
                  "animated-border aspect-[16/9] w-full transition-[border-color,box-shadow] duration-(--motion-base) group-hover:border-line-strong group-hover:shadow-raised lg:col-span-6",
                  flipped && "lg:order-2",
                )}
              />
              <div className={cn("lg:col-span-6", flipped && "lg:order-1")}>
                <p className="flex flex-wrap items-center gap-3 font-mono text-label tracking-[0.14em] uppercase">
                  <span className="text-accent-strong">{numeral} — Featured</span>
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
                <p className="mt-3 max-w-prose text-body-lg text-muted">{project.summary}</p>
                <p className="mt-4 font-mono text-caption tracking-[0.14em] text-faint uppercase">
                  {project.category} · {project.yearLabel ?? project.year}
                </p>
                <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li key={tech}>
                      <Badge variant="outline">{tech}</Badge>
                    </li>
                  ))}
                </ul>
                <p className="mt-6">
                  <a
                    href={`/projects/${project.slug}`}
                    className="font-medium text-accent-strong underline decoration-accent/40 underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent hover:decoration-accent"
                  >
                    Read the case study <span aria-hidden="true">→</span>
                  </a>
                </p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
