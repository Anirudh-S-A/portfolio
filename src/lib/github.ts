/**
 * GitHub public-profile parsing (pure + defensive).
 * Fetching lives in the server component (src/components/sections/
 * github-activity.tsx) so any token stays server-side; this module only
 * shapes untrusted API JSON into display models and is unit-testable
 * with fixture data.
 */

export type GitHubProfile = {
  login: string;
  name: string;
  bio: string;
  avatarUrl: string;
  htmlUrl: string;
  followers: number;
  following: number;
  publicRepos: number;
};

export type GitHubRepo = {
  name: string;
  htmlUrl: string;
  description: string;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function num(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export function parseGitHubProfile(json: unknown): GitHubProfile | null {
  if (!isRecord(json) || typeof json.login !== "string") return null;
  return {
    login: json.login,
    name: str(json.name, json.login),
    bio: str(json.bio),
    avatarUrl: str(json.avatar_url),
    htmlUrl: str(json.html_url, `https://github.com/${json.login}`),
    followers: num(json.followers),
    following: num(json.following),
    publicRepos: num(json.public_repos),
  };
}

export function parseGitHubRepos(json: unknown, limit = 6): GitHubRepo[] {
  if (!Array.isArray(json)) return [];
  const repos: GitHubRepo[] = [];
  for (const item of json) {
    if (!isRecord(item) || typeof item.name !== "string") continue;
    repos.push({
      name: item.name,
      htmlUrl: str(item.html_url, "#"),
      description: str(item.description),
      language: typeof item.language === "string" ? item.language : null,
      stargazersCount: num(item.stargazers_count),
      forksCount: num(item.forks_count),
      updatedAt: str(item.updated_at),
    });
    if (repos.length >= limit) break;
  }
  return repos;
}

/** True for placeholder usernames that should not trigger a live fetch. */
export function isPlaceholderGitHubUsername(username: string | undefined): boolean {
  if (!username) return true;
  const u = username.trim().toLowerCase();
  return u === "" || u.includes("your-") || u.startsWith("[") || u === "username";
}

export function formatGitHubDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" });
}
