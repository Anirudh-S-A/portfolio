import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Writing content system: MDX files with frontmatter under
 * src/content/writing/. No database, no CMS — the filesystem at build
 * time is the only store. Metadata is read from each file's frontmatter;
 * slug = filename without extension.
 */

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date string as authored in frontmatter. */
  date: string;
  tags: string[];
  draft: boolean;
  readingTimeMinutes: number;
};

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "writing");
const WORDS_PER_MINUTE = 200;

export function readingTimeMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function toMeta(slug: string, data: Record<string, unknown>, content: string): ArticleMeta {
  const tags = Array.isArray(data.tags)
    ? data.tags.filter((t): t is string => typeof t === "string")
    : [];
  const dateValue = data.date;
  const date =
    dateValue instanceof Date
      ? dateValue.toISOString().slice(0, 10)
      : typeof dateValue === "string"
        ? dateValue
        : "";
  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    description: typeof data.description === "string" ? data.description : "",
    date,
    tags,
    draft: data.draft === true,
    readingTimeMinutes: readingTimeMinutes(content),
  };
}

/** All published articles, newest first. Drafts excluded (set draft: true in frontmatter to hide). */
export function listArticles(): ArticleMeta[] {
  let files: string[];
  try {
    files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));
  } catch {
    return [];
  }

  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return toMeta(slug, data, content);
    })
    .filter((article) => !article.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function getArticleMeta(slug: string): ArticleMeta | undefined {
  return listArticles().find((a) => a.slug === slug);
}

export function listAllTags(): string[] {
  return [...new Set(listArticles().flatMap((a) => a.tags))].sort();
}

/** Related articles: most shared tags first, then newest. Excludes self. */
export function getRelatedArticles(article: ArticleMeta, limit = 3): ArticleMeta[] {
  return listArticles()
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({ article: a, shared: a.tags.filter((t) => article.tags.includes(t)).length }))
    .sort((x, y) => y.shared - x.shared || y.article.date.localeCompare(x.article.date))
    .slice(0, limit)
    .map(({ article: a }) => a);
}

export function formatArticleDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
