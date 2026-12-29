import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/site";
import { listArticles } from "@/lib/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/projects"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/writing"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/style-guide"), changeFrequency: "monthly", priority: 0.3 },
  ];

  for (const project of projects) {
    routes.push({
      url: absoluteUrl(`/projects/${project.slug}`),
      changeFrequency: "monthly",
      priority: project.featured ? 0.8 : 0.6,
    });
  }

  for (const article of listArticles()) {
    routes.push({
      url: absoluteUrl(`/writing/${article.slug}`),
      lastModified: article.date ? new Date(article.date) : undefined,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return routes;
}
