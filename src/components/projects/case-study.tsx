import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ArrowLink } from "@/components/ui/link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./project-card";
import { ProjectVisual } from "./project-visual";
import { TechTagLink } from "./tech-tag";

/* ------------------------------------------------------------------ */
/* Shared case-study section wrapper                                   */
/* ------------------------------------------------------------------ */

export function CaseStudySection({
  index,
  title,
  intro,
  children,
}: {
  index: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={`cs-${index}`} className="scroll-mt-24">
      <Reveal>
        <h2
          id={`cs-${index}`}
          className="flex items-baseline gap-4 font-display text-h2 font-medium text-foreground"
        >
          <span
            aria-hidden="true"
            className="font-mono text-label tracking-[0.14em] text-accent-strong"
          >
            {index}
          </span>
          {title}
        </h2>
        {intro ? <p className="mt-3 max-w-prose text-body-lg text-muted">{intro}</p> : null}
      </Reveal>
      <Reveal delay={90}>
        <div className="mt-7">{children}</div>
      </Reveal>
    </section>
  );
}

function ProseList({ items }: { items: string[] }) {
  return (
    <div className="grid max-w-none gap-5">
      {items.map((item, i) => (
        <p key={i} className="max-w-prose text-body-lg leading-relaxed text-muted">
          {item}
        </p>
      ))}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex max-w-prose flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body-lg text-muted">
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-accent-strong">
            —
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function CaseStudyHero({ project }: { project: Project }) {
  const meta: Array<[string, string]> = [
    ["Category", project.category],
    ["Year", project.yearLabel ?? String(project.year)],
    ["Role", project.role],
  ];

  return (
    <header>
      <Container className="pt-10 lg:pt-16">
        <Reveal>
          <ArrowLink href="/projects">All projects</ArrowLink>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-8 flex flex-wrap items-center gap-3 font-mono text-label tracking-[0.14em] uppercase">
            <span className="text-accent-strong">{project.category}</span>
            <span aria-hidden="true" className="text-faint">
              /
            </span>
            <span className="text-muted">{project.yearLabel ?? project.year}</span>
            {project.status === "example" ? <Badge variant="accent">Template entry</Badge> : null}
            {project.featured ? <Badge variant="outline">Featured</Badge> : null}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <h1 className="mt-5 max-w-4xl font-display text-display font-medium text-foreground">
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-6 max-w-prose text-body-lg text-muted">{project.summary}</p>
        </Reveal>

        {project.status === "example" ? (
          <Reveal delay={300}>
            <p className="mt-6 max-w-prose rounded-md border border-dashed border-line-strong bg-surface px-4 py-3 font-mono text-caption text-muted">
              Template project — content is illustrative structure, not a shipped case study. Real,
              verified projects replace entries in src/data/projects.ts.
            </p>
          </Reveal>
        ) : null}

        <Reveal delay={320}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.liveUrl ? (
              <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer" size="lg">
                Live demo <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </Button>
            ) : null}
            {project.githubUrl ? (
              <Button
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
              >
                View on GitHub <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </Button>
            ) : null}
            {!project.liveUrl && !project.githubUrl ? (
              <p className="font-mono text-caption text-faint">
                No public links yet — they appear here once the project ships.
              </p>
            ) : null}
          </div>
        </Reveal>
      </Container>

      <Container className="mt-12">
        <Reveal delay={120}>
          <ProjectVisual
            media={
              project.thumbnail ?? {
                alt: project.title,
                caption: `${project.title} — visual placeholder`,
                pattern: project.pattern,
              }
            }
            label={project.title}
            className="aspect-[16/8] w-full"
          />
        </Reveal>
        <Reveal delay={180}>
          <dl className="mt-8 grid gap-x-8 gap-y-6 border-y border-line py-7 sm:grid-cols-3">
            {meta.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1.5">
                <dt className="font-mono text-label tracking-[0.14em] text-faint uppercase">
                  {label}
                </dt>
                <dd className="text-body font-medium text-foreground">{value}</dd>
              </div>
            ))}
            <div className="flex flex-col gap-1.5 sm:col-span-3 lg:col-span-1">
              <dt className="font-mono text-label tracking-[0.14em] text-faint uppercase">
                Technologies
              </dt>
              <dd>
                <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li key={tech}>
                      <TechTagLink tech={tech} />
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </Reveal>
      </Container>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Body sections (each renders only when its data exists)              */
/* ------------------------------------------------------------------ */

export function CaseStudyBody({ project }: { project: Project }) {
  let n = 0;
  const next = () => String(++n).padStart(2, "0");

  return (
    <Container className="flex flex-col gap-20 py-20 lg:gap-28 lg:py-24">
      {project.description.length > 0 ? (
        <CaseStudySection index={next()} title="Overview">
          <ProseList items={project.description} />
        </CaseStudySection>
      ) : null}

      {project.problem || project.motivation ? (
        <CaseStudySection index={next()} title="Problem & motivation">
          <div className="grid gap-8 lg:grid-cols-2">
            {project.problem ? (
              <div>
                <h3 className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                  Problem
                </h3>
                <p className="mt-3 max-w-prose text-body-lg leading-relaxed text-muted">
                  {project.problem}
                </p>
              </div>
            ) : null}
            {project.motivation ? (
              <div>
                <h3 className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                  Motivation
                </h3>
                <p className="mt-3 max-w-prose text-body-lg leading-relaxed text-muted">
                  {project.motivation}
                </p>
              </div>
            ) : null}
          </div>
        </CaseStudySection>
      ) : null}

      {project.architecture?.length ? (
        <CaseStudySection
          index={next()}
          title="Architecture"
          intro="The shape of the system, and the decisions that shaped it."
        >
          <ProseList items={project.architecture} />
        </CaseStudySection>
      ) : null}

      {project.implementation?.length ? (
        <CaseStudySection
          index={next()}
          title="Implementation"
          intro="How it was actually built — structure, data flow, and craft."
        >
          <ProseList items={project.implementation} />
        </CaseStudySection>
      ) : null}

      {project.screenshots.length > 0 ? (
        <CaseStudySection
          index={next()}
          title="Screenshots"
          intro="Interfaces and artefacts from the build."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {project.screenshots.map((shot, i) => (
              <figure key={`${shot.alt}-${i}`}>
                <ProjectVisual
                  media={shot}
                  label={shot.caption ?? project.title}
                  className="aspect-[16/10] w-full"
                />
                {shot.caption ? (
                  <figcaption className="mt-2.5 font-mono text-caption text-muted">
                    {shot.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </CaseStudySection>
      ) : null}

      {project.challenges?.length ? (
        <CaseStudySection
          index={next()}
          title="Technical challenges & solutions"
          intro="The hard parts, paired with what was done about them."
        >
          <ol className="flex flex-col">
            {project.challenges.map((item, i) => (
              <li
                key={i}
                className="grid gap-5 border-t border-line py-8 first:border-t-0 first:pt-0 lg:grid-cols-2 lg:gap-12"
              >
                <div>
                  <h3 className="flex items-baseline gap-3 font-display text-h3 font-medium text-foreground">
                    <span aria-hidden="true" className="font-mono text-caption text-accent-strong">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    Challenge
                  </h3>
                  <p className="mt-2.5 text-body-lg leading-relaxed text-muted">{item.challenge}</p>
                </div>
                <div>
                  <h3 className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                    Solution
                  </h3>
                  <p className="mt-2.5 text-body-lg leading-relaxed text-muted">{item.solution}</p>
                </div>
              </li>
            ))}
          </ol>
        </CaseStudySection>
      ) : null}

      {project.results?.length ? (
        <CaseStudySection
          index={next()}
          title="Results"
          intro="Outcomes — verified measures where they exist, shipped capability where they do not."
        >
          <BulletList items={project.results} />
        </CaseStudySection>
      ) : null}

      {project.lessonsLearned?.length ? (
        <CaseStudySection index={next()} title="Lessons learned">
          <BulletList items={project.lessonsLearned} />
        </CaseStudySection>
      ) : null}

      {project.futureImprovements?.length ? (
        <CaseStudySection index={next()} title="Future improvements">
          <BulletList items={project.futureImprovements} />
        </CaseStudySection>
      ) : null}
    </Container>
  );
}

/* ------------------------------------------------------------------ */
/* ML extension                                                        */
/* ------------------------------------------------------------------ */

export function MlCaseStudy({ project }: { project: Project }) {
  if (!project.ml) return null;
  const { ml } = project;

  return (
    <Container className="flex flex-col gap-20 pb-4 lg:gap-28">
      <div className="rounded-xl border border-line bg-surface-sunken/60 p-6 sm:p-10 lg:p-12">
        <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
          Machine-learning annex
        </p>
        <h2 className="mt-3 font-display text-h2 font-medium text-foreground">
          Data, model &amp; <em className="font-light text-accent-strong italic">evaluation.</em>
        </h2>

        <div className="mt-12 flex flex-col gap-16">
          {ml.datasets.length ? (
            <section aria-label="Datasets">
              <h3 className="font-display text-h3 font-medium">Datasets</h3>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {ml.datasets.map((dataset) => (
                  <article
                    key={dataset.name}
                    className="rounded-lg border border-line bg-surface p-6"
                  >
                    <h4 className="font-medium text-foreground">{dataset.name}</h4>
                    {dataset.size ? (
                      <p className="mt-1 font-mono text-caption text-faint">{dataset.size}</p>
                    ) : null}
                    <p className="mt-3 text-body text-muted">{dataset.description}</p>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {ml.modelArchitecture.length ? (
            <section aria-label="Model architecture">
              <h3 className="font-display text-h3 font-medium">Model architecture</h3>
              <div className="mt-4">
                <ProseList items={ml.modelArchitecture} />
              </div>
            </section>
          ) : null}

          {ml.training.length ? (
            <section aria-label="Training details">
              <h3 className="font-display text-h3 font-medium">Training details</h3>
              <div className="mt-4">
                <BulletList items={ml.training} />
              </div>
            </section>
          ) : null}

          {ml.metrics.length ? (
            <section aria-label="Evaluation metrics">
              <h3 className="font-display text-h3 font-medium">Evaluation metrics</h3>
              <div className="mt-5 overflow-x-auto rounded-lg border border-line bg-surface">
                <table className="w-full min-w-[32rem] text-left">
                  <thead>
                    <tr className="border-b border-line-strong font-mono text-label tracking-[0.14em] text-faint uppercase">
                      <th scope="col" className="px-5 py-3.5 font-medium">
                        Metric
                      </th>
                      <th scope="col" className="px-5 py-3.5 font-medium">
                        Value
                      </th>
                      <th scope="col" className="px-5 py-3.5 font-medium">
                        Note
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ml.metrics.map((metric) => (
                      <tr key={metric.name} className="border-b border-line last:border-b-0">
                        <th scope="row" className="px-5 py-4 text-body font-medium text-foreground">
                          {metric.name}
                        </th>
                        <td className="px-5 py-4 font-display text-h3 text-accent-strong">
                          {metric.value}
                        </td>
                        <td className="px-5 py-4 text-small text-muted">{metric.note ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {ml.visualisations.length ? (
            <section aria-label="Visualisations">
              <h3 className="font-display text-h3 font-medium">Visualisations</h3>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {ml.visualisations.map((viz, i) => (
                  <figure key={`${viz.alt}-${i}`}>
                    <ProjectVisual
                      media={viz}
                      label={viz.caption ?? "Visualisation"}
                      className="aspect-[16/10] w-full"
                    />
                    {viz.caption ? (
                      <figcaption className="mt-2.5 font-mono text-caption text-muted">
                        {viz.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          {ml.results.length ? (
            <section aria-label="Results">
              <h3 className="font-display text-h3 font-medium">Results</h3>
              <div className="mt-4">
                <BulletList items={ml.results} />
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </Container>
  );
}

/* ------------------------------------------------------------------ */
/* Related projects                                                    */
/* ------------------------------------------------------------------ */

export function RelatedProjects({ related }: { related: Project[] }) {
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="related-heading" className="font-display text-h2 font-medium text-foreground">
            Related <em className="font-light text-accent-strong italic">projects.</em>
          </h2>
          <ArrowLink href="/projects">Browse all projects</ArrowLink>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={i * 90} className="h-full">
                <ProjectCard project={project} className="h-full" />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className={cn("mt-6 font-mono text-caption text-faint")}>
          Same category first, then the rest of the index.
        </p>
      </Container>
    </section>
  );
}
