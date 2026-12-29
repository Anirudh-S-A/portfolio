import { Container } from "@/components/ui/container";
import { GhostWord } from "@/components/ui/ghost-word";
import { ArrowLink } from "@/components/ui/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects } from "@/data/projects";
import { HorizontalWorkTrack } from "./horizontal-work-track";

/**
 * Featured projects (Phase 10–13 recomposition) — pinned horizontal
 * track on desktop (vertical scroll drives horizontal travel), static
 * vertical stack on mobile/reduced-motion. Full explorer at /projects.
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
          description="Flagship entries open into full case studies — problem, architecture, challenges, results, and lessons. On desktop, keep scrolling to travel the shelf; on mobile it stacks."
        />
      </Container>

      {featuredProjects.length > 0 ? (
        <HorizontalWorkTrack featured={featuredProjects} />
      ) : (
        <Container>
          <p className="mt-10 rounded-lg border border-dashed border-line-strong bg-surface px-6 py-12 text-center text-body text-muted">
            No featured projects yet — verified work will be marked featured in{" "}
            <code className="font-mono text-small">src/data/projects.ts</code>.
          </p>
        </Container>
      )}

      <Container>
        <div className="mt-4">
          <ArrowLink href="/projects">Open the project explorer</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
