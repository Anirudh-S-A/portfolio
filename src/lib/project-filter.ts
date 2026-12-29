import type { Project } from "@/data/projects";

export type ProjectSort = "newest" | "oldest" | "title";

export type ProjectFilter = {
  query: string;
  category: string;
  tech: string;
  sort: ProjectSort;
};

export function projectMatches(p: Project, f: ProjectFilter): boolean {
  if (f.category !== "All" && p.category !== f.category) return false;
  if (f.tech !== "All" && !p.technologies.includes(f.tech)) return false;
  const q = f.query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [p.title, p.summary, p.category, p.role, ...p.technologies, ...p.description]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function filterProjects(allProjects: Project[], f: ProjectFilter): Project[] {
  const filtered = allProjects.filter((p) => projectMatches(p, f));
  switch (f.sort) {
    case "newest":
      return filtered.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
    case "oldest":
      return filtered.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
    case "title":
      return filtered.sort((a, b) => a.title.localeCompare(b.title));
  }
}
