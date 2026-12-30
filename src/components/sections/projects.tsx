import { Container } from "@/components/ui/container";
import { GhostWord } from "@/components/ui/ghost-word";
import { ArrowLink } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TiltCard } from "@/components/ui/tilt-card";
import { ProjectCard } from "@/components/projects/project-card";
import { featuredProjects } from "@/data/projects";

/**
 * Featured projects — simple side-by-side cards (the pinned horizontal
 * shelf was removed: it clipped on short screens and dominated the page).
 * Two compact cards on desktop, stacked on mobile, with tilt/spotlight
 * hover and the card's expandable quick facts.
 */
export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-x-clip py-20 lg:py-28"
    >
      <GhostWord>WORK</GhostWord>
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
          description="Flagship entries open into full case studies — problem, architecture, challenges, results, and lessons."
        />

        {featuredProjects.length > 0 ? (
          <ul
            className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2"
            aria-label="Featured projects"
          >
            {featuredProjects.map((project, i) => (
              <li key={project.slug}>
                <Reveal delay={i * 100} className="h-full">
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
          <p className="mt-10 rounded-lg border border-dashed border-line-strong bg-surface px-6 py-12 text-center text-body text-muted">
            No featured projects yet — verified work will be marked featured in{" "}
            <code className="font-mono text-small">src/data/projects.ts</code>.
          </p>
        )}

        <div className="mt-10">
          <ArrowLink href="/projects">Open the project explorer</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
