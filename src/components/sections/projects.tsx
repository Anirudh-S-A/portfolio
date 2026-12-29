import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { ArrowLink } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectVisual } from "@/components/projects/project-visual";
import { TechTagLink } from "@/components/projects/tech-tag";
import { featuredProjects, type Project } from "@/data/projects";
import { cn } from "@/lib/cn";

/**
 * Homepage featured projects — alternating editorial rows (no card grid),
 * rendering only `featured` entries from the project content model.
 * Each row links to its full case study.
 */
function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;
  const numeral = String(index + 1).padStart(2, "0");

  return (
    <Reveal>
      <article className="group grid items-center gap-8 border-t border-line py-12 first:border-t-0 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <a
          href={`/projects/${project.slug}`}
          aria-label={`Read the ${project.title} case study`}
          className="block lg:col-span-5"
          tabIndex={-1}
        >
          <ProjectVisual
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
              "aspect-[16/10] w-full transition-[border-color,box-shadow] duration-(--motion-base) ease-(--ease-standard) group-hover:border-line-strong group-hover:shadow-raised",
              flipped && "lg:order-2",
            )}
          />
        </a>

        <div className={cn("lg:col-span-7", flipped && "lg:order-1")}>
          <p className="flex flex-wrap items-center gap-3 font-mono text-label tracking-[0.14em] uppercase">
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
          <p className="mt-4 max-w-prose text-body-lg text-muted">{project.summary}</p>
          <p className="mt-4 text-body text-muted">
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

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ArrowLink href={`/projects/${project.slug}`}>Read case study</ArrowLink>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-strong underline decoration-accent/40 underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent hover:decoration-accent"
              >
                Live demo <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-strong underline decoration-accent/40 underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent hover:decoration-accent"
              >
                GitHub <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Featured projects"
          title={
            <span id="projects-heading">
              Selected work,{" "}
              <em className="font-light text-accent-strong italic">honestly labelled.</em>
            </span>
          }
          description="Flagship entries open into full case studies — problem, architecture, challenges, results, and lessons. Browse the complete index to search, filter, and sort."
        />
        {featuredProjects.length > 0 ? (
          <div className="mt-6">
            {featuredProjects.map((project, i) => (
              <ProjectRow key={project.slug} project={project} index={i} />
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-lg border border-dashed border-line-strong bg-surface px-6 py-12 text-center text-body text-muted">
            No featured projects yet — verified work will be marked featured in{" "}
            <code className="font-mono text-small">src/data/projects.ts</code>.
          </p>
        )}
        <div className="mt-4">
          <ArrowLink href="/projects">Open the project explorer</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
