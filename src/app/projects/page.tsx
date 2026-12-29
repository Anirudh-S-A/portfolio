import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FeaturedProjects } from "@/components/projects/featured-projects";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects, projects } from "@/data/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects — Explorer",
  description:
    "Search, filter, and sort the project index, then open a full case study for architecture, challenges, results, and lessons learned.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ tech?: string; category?: string }>;
}) {
  const { tech, category } = await searchParams;
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Container className="pt-14 pb-6 lg:pt-20">
          <Reveal>
            <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
              Project explorer
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-5 max-w-4xl font-display text-display font-medium text-foreground">
              The <em className="font-light text-accent-strong italic">index</em> of work.
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-prose text-body-lg text-muted">
              {projects.length} {projects.length === 1 ? "project" : "projects"} filed — search by
              keyword, narrow by category or technology, sort, then open a case study for the full
              record: problem, architecture, challenges, results, and what was learned.
            </p>
          </Reveal>
        </Container>

        {featuredProjects.length > 0 ? (
          <section
            id="featured"
            aria-labelledby="featured-heading"
            className="scroll-mt-24 py-14 lg:py-20"
          >
            <Container>
              <SectionHeading
                index="★"
                eyebrow="Featured"
                title={
                  <span id="featured-heading">
                    Start with{" "}
                    <em className="font-light text-accent-strong italic">the featured.</em>
                  </span>
                }
              />
              <div className="mt-4">
                <FeaturedProjects featured={featuredProjects} />
              </div>
            </Container>
          </section>
        ) : null}

        <section
          id="all-projects"
          aria-labelledby="all-projects-heading"
          className="scroll-mt-24 pb-24 lg:pb-32"
        >
          <Container>
            <SectionHeading
              index="01"
              eyebrow="All projects"
              title={
                <span id="all-projects-heading">
                  Search the <em className="font-light text-accent-strong italic">full record.</em>
                </span>
              }
              description="Filters combine: search text matches titles, summaries, roles, and technologies. Counts update live."
            />
            <div className="mt-10">
              <ProjectExplorer
                allProjects={projects}
                initialTech={tech}
                initialCategory={category}
              />
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
