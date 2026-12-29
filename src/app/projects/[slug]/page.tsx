import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import {
  CaseStudyBody,
  CaseStudyHero,
  MlCaseStudy,
  RelatedProjects,
} from "@/components/projects/case-study";
import { getProjectBySlug, getRelatedProjects, projects } from "@/data/projects";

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
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project);

  return (
    <>
      <SiteHeader />
      <main>
        <article>
          <CaseStudyHero project={project} />
          <CaseStudyBody project={project} />
          <MlCaseStudy project={project} />
          <RelatedProjects related={related} />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
