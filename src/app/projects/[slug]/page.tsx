import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import {
  CaseStudyBodyContent,
  CaseStudyHero,
  CaseStudyRail,
  MlCaseStudy,
  ProjectPrevNext,
  RelatedProjects,
} from "@/components/projects/case-study";
import { Container } from "@/components/ui/container";
import { ArrowLink } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { CaseStudyRailNav, type CaseSectionLink } from "@/components/projects/case-study-rail-nav";
import { getProjectBySlug, getRelatedProjects, projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project);

  // Section list mirrors CaseStudyBodyContent's conditional numbering (cs-01…).
  const caseSections: CaseSectionLink[] = [];
  {
    let n = 0;
    const add = (label: string, present: boolean) => {
      if (present) caseSections.push({ id: `cs-${String(++n).padStart(2, "0")}`, label });
    };
    add("Overview", project.description.length > 0);
    add("Problem & motivation", Boolean(project.problem || project.motivation));
    add("Architecture", Boolean(project.architecture?.length));
    add("Implementation", Boolean(project.implementation?.length));
    add("Screenshots", project.screenshots.length > 0);
    add("Challenges & solutions", Boolean(project.challenges?.length));
    add("Results", Boolean(project.results?.length));
    add("Lessons learned", Boolean(project.lessonsLearned?.length));
    add("Future improvements", Boolean(project.futureImprovements?.length));
  }

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: absoluteUrl(`/projects/${project.slug}`),
          genre: project.category,
          dateCreated: String(project.year),
          author: { "@type": "Person", name: "Portfolio author" },
        }}
      />
      <SiteHeader />
      <CaseStudyRailNav sections={caseSections} />
      <main id="main-content">
        <article>
          <Container className="pt-10 lg:pt-16">
            <Reveal>
              <ArrowLink href="/projects">All projects</ArrowLink>
            </Reveal>
            {/* Dossier layout: DOM order header → rail → body gives the right
                mobile reading order (title, visual, then case text); on desktop
                the rail is placed in column 1 spanning rows and sticks. */}
            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
                <CaseStudyHero project={project} />
              </div>
              <aside className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
                <div className="lg:sticky lg:top-24">
                  <CaseStudyRail project={project} />
                </div>
              </aside>
              <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2">
                <CaseStudyBodyContent project={project} />
                <ProjectPrevNext project={project} />
              </div>
            </div>
          </Container>
          <div className="mt-16 lg:mt-20">
            <MlCaseStudy project={project} />
          </div>
          <RelatedProjects related={related} />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
