import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile } from "@/data/profile";
import {
  formatGitHubDate,
  isPlaceholderGitHubUsername,
  parseGitHubProfile,
  parseGitHubRepos,
  type GitHubProfile,
  type GitHubRepo,
} from "@/lib/github";

/**
 * Public GitHub activity (server component).
 *
 * - Fetches server-side only; optional GITHUB_TOKEN is read here
 *   (never NEXT_PUBLIC_, never shipped to the browser).
 * - Cached for 1 hour via fetch revalidation.
 * - Placeholder username, HTTP errors, and network failures all render
 *   a graceful notice instead of breaking the page.
 */
async function fetchGitHub(): Promise<{
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  configured: boolean;
} | null> {
  const username = profile.githubUsername?.trim();
  if (isPlaceholderGitHubUsername(username)) return { profile: null, repos: [], configured: false };
  if (!username) return null;

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const init: RequestInit = { headers, next: { revalidate: 3600 } };
  const [profileRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, init),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
      init,
    ),
  ]);

  if (!profileRes.ok) return null;
  const profileJson: unknown = await profileRes.json();
  const reposJson: unknown = reposRes.ok ? await reposRes.json() : [];
  return {
    profile: parseGitHubProfile(profileJson),
    repos: parseGitHubRepos(reposJson),
    configured: true,
  };
}

export async function GitHubActivity() {
  let data: Awaited<ReturnType<typeof fetchGitHub>> = null;
  try {
    data = await fetchGitHub();
  } catch {
    data = null;
  }

  const username = profile.githubUsername?.trim();

  return (
    <section aria-labelledby="github-heading" className="scroll-mt-24 py-20 lg:py-24">
      <Container>
        <SectionHeading
          index="§"
          eyebrow="Open source"
          title={
            <span id="github-heading">
              Public <em className="font-light text-accent-strong italic">activity.</em>
            </span>
          }
          description="Pulled live from the GitHub API (server-side, cached for an hour). No token ever reaches the browser."
        />

        <Reveal delay={100}>
          {data?.configured === false ? (
            <div className="mt-12 rounded-lg border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
              <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                GitHub integration not configured
              </p>
              <p className="mx-auto mt-3 max-w-prose text-body text-muted">
                Set a real username in{" "}
                <code className="font-mono text-small">src/data/profile.ts</code> (
                <code className="font-mono text-small">githubUsername</code>) and recent public
                repositories will appear here automatically.
              </p>
            </div>
          ) : data === null || data.profile === null ? (
            <div className="mt-12 rounded-lg border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
              <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                GitHub unavailable right now
              </p>
              <p className="mx-auto mt-3 max-w-prose text-body text-muted">
                The API didn&apos;t answer this time — the rest of the site is unaffected.
                {username ? (
                  <>
                    {" "}
                    Visit{" "}
                    <a
                      href={`https://github.com/${encodeURIComponent(username)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-accent-strong underline underline-offset-4 hover:decoration-accent"
                    >
                      github.com/{username} <span aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>{" "}
                    directly.
                  </>
                ) : null}
              </p>
            </div>
          ) : (
            <div className="mt-12 overflow-hidden rounded-lg border border-line bg-surface">
              <div className="flex flex-wrap items-center gap-5 border-b border-line p-6 sm:p-8">
                {data.profile.avatarUrl ? (
                  <Image
                    src={data.profile.avatarUrl}
                    alt=""
                    width={64}
                    height={64}
                    className="rounded-full border border-line"
                    unoptimized={false}
                  />
                ) : null}
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-h3 font-medium text-foreground">
                    <a
                      href={data.profile.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent-strong hover:underline hover:decoration-accent"
                    >
                      {data.profile.name}
                    </a>{" "}
                    <span className="font-mono text-small font-normal text-faint">
                      @{data.profile.login}
                    </span>
                  </h3>
                  {data.profile.bio ? (
                    <p className="mt-1 max-w-prose text-body text-muted">{data.profile.bio}</p>
                  ) : null}
                </div>
                <p className="font-mono text-caption text-muted">
                  {data.profile.followers} followers · {data.profile.publicRepos} repos
                </p>
              </div>

              {data.repos.length > 0 ? (
                <ul aria-label="Recent repositories">
                  {data.repos.map((repo) => (
                    <li
                      key={repo.name}
                      className="group grid gap-2 border-b border-line px-6 py-5 transition-colors duration-(--motion-base) last:border-b-0 hover:bg-surface-raised sm:px-8 md:grid-cols-[1fr_auto] md:items-baseline"
                    >
                      <div>
                        <a
                          href={repo.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-foreground underline-offset-4 group-hover:text-accent-strong group-hover:underline hover:decoration-accent"
                        >
                          {repo.name} <span aria-hidden="true">↗</span>
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                        {repo.description ? (
                          <p className="mt-1 max-w-prose text-body text-muted">
                            {repo.description}
                          </p>
                        ) : null}
                      </div>
                      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-caption text-faint">
                        {repo.language ? <Badge variant="outline">{repo.language}</Badge> : null}
                        <span aria-label={`${repo.stargazersCount} stars`}>
                          ★ {repo.stargazersCount}
                        </span>
                        <span aria-label={`${repo.forksCount} forks`}>⑂ {repo.forksCount}</span>
                        <span>Updated {formatGitHubDate(repo.updatedAt)}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-6 py-8 text-body text-muted sm:px-8">
                  No public repositories to show yet.
                </p>
              )}
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
