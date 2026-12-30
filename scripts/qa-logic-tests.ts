/**
 * QA logic tests (Sprint 7) — pure-function suites runnable with:
 *   pnpm test:logic
 * Covers contact validation, rate limiting, GitHub parsing, résumé
 * missing-file handling, command-palette filtering, terminal commands,
 * project filtering/sorting/related, and writing helpers.
 * HTTP-level behaviour is covered by the production-build checks in QA.
 */
import assert from "node:assert/strict";
import { activeSectionIndex } from "../src/lib/active-section.ts";
import { filterPaletteCommands, paletteCommands } from "../src/lib/command-commands.ts";
import { sanitiseContactInput, validateContact, isValidContact } from "../src/lib/contact.ts";
import {
  parseGitHubProfile,
  parseGitHubRepos,
  isPlaceholderGitHubUsername,
} from "../src/lib/github.ts";
import { filterProjects } from "../src/lib/project-filter.ts";
import { createRateLimiter } from "../src/lib/rate-limit.ts";
import { downloadResume, RESUME_PATH } from "../src/lib/resume.ts";
import { runTerminalCommand } from "../src/lib/terminal-commands.ts";
import {
  motion,
  staggerDelay,
  prefersReducedMotion,
  clamp01,
  pinnedScrollProgress,
} from "../src/lib/motion.ts";
import { readingTimeMinutes, listArticles, getRelatedArticles } from "../src/lib/writing.ts";
import { projects, getProjectNeighbors, getRelatedProjects } from "../src/data/projects.ts";

let passed = 0;
function check(name: string, condition: boolean) {
  assert.ok(condition, name);
  passed += 1;
  console.log(`PASS ${name}`);
}

/* Contact validation */
const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Hello there",
  message: "A sufficiently long message for testing purposes.",
};
check("contact: valid passes", isValidContact(sanitiseContactInput(valid)));
check("contact: bad email flagged", Boolean(validateContact({ ...valid, email: "nope" }).email));
check(
  "contact: short message flagged",
  Boolean(validateContact({ ...valid, message: "hi" }).message),
);
check("contact: short name flagged", Boolean(validateContact({ ...valid, name: "x" }).name));
check(
  "contact: sanitise trims/lowercases",
  sanitiseContactInput({
    name: "  Ada  L ",
    email: " ADA@Example.COM ",
    subject: " Hi ",
    message: "x",
  }).email === "ada@example.com",
);
check("contact: non-object safe", sanitiseContactInput(null).name === "");

/* Rate limiter */
const limiter = createRateLimiter({ limit: 2, windowMs: 60_000 });
check("rate-limit: initial budget", limiter.hasBudget("a"));
limiter.consume("a");
limiter.consume("a");
check("rate-limit: exhausted", !limiter.hasBudget("a"));
check("rate-limit: per-key isolation", limiter.hasBudget("b"));

/* GitHub parsing */
const ghProfile = parseGitHubProfile({
  login: "octocat",
  name: "The Octocat",
  bio: "hi",
  avatar_url: "https://avatars.githubusercontent.com/u/1",
  html_url: "https://github.com/octocat",
  followers: 10,
  following: 2,
  public_repos: 8,
});
check("github: profile parses", ghProfile?.login === "octocat" && ghProfile.followers === 10);
check("github: junk profile -> null", parseGitHubProfile({ nope: 1 }) === null);
const ghRepos = parseGitHubRepos([
  {
    name: "a",
    html_url: "https://x/a",
    description: null,
    language: "TypeScript",
    stargazers_count: 3,
    forks_count: 1,
    updated_at: "2026-01-02T00:00:00Z",
  },
  { bad: 1 },
]);
check(
  "github: repos parse + junk filtered",
  ghRepos.length === 1 && ghRepos[0]?.language === "TypeScript",
);
check("github: non-array -> []", parseGitHubRepos({}).length === 0);
check(
  "github: placeholder detection",
  isPlaceholderGitHubUsername("your-username") && !isPlaceholderGitHubUsername("octocat"),
);

/* Résumé missing-file handling */
const missing = await downloadResume(async () => ({ ok: false, status: 404 }) as Response);
check("resume: missing file graceful", !missing.ok && missing.reason.includes("404"));
check("resume: default path", RESUME_PATH === "/resume.pdf");

/* Command palette */
check("palette: 9 commands", paletteCommands.length === 9);
check(
  "palette: filter theme",
  filterPaletteCommands("theme")
    .map((c) => c.id)
    .join() === "theme",
);
check(
  "palette: filter download resume",
  filterPaletteCommands("download resume")
    .map((c) => c.id)
    .join() === "resume",
);
check("palette: no match", filterPaletteCommands("zzzz").length === 0);

/* Terminal (allow-list only — injection-shaped input must be inert) */
function terminalOutput(input: string): string {
  const result = runTerminalCommand(input);
  return result.type === "output" ? result.lines.join("\n") : "";
}
check("terminal: help lists commands", terminalOutput("help").includes("projects"));
check("terminal: clear", runTerminalCommand(" CLEAR ").type === "clear");
check(
  "terminal: projects lists slugs",
  terminalOutput("projects").includes(projects[0]?.slug ?? "§"),
);
check("terminal: skills", terminalOutput("skills").includes("TypeScript"));
check("terminal: contact has email", terminalOutput("contact").includes("@"));
check("terminal: rm -rf inert", terminalOutput("rm -rf /").startsWith("command not found"));
check("terminal: eval-shaped inert", terminalOutput("alert(1)").startsWith("command not found"));
check(
  "terminal: empty noop",
  terminalOutput("  ") === "" && runTerminalCommand("").type === "output",
);

/* Project filtering/sorting/related */
const base = { query: "", category: "All", tech: "All", sort: "newest" as const };
check(
  "projects: all newest first",
  filterProjects(projects, base)[0]?.year === Math.max(...projects.map((p) => p.year)),
);
check("projects: tech filter", filterProjects(projects, { ...base, tech: "Python" }).length === 1);
check(
  "projects: search no match",
  filterProjects(projects, { ...base, query: "zzz-no-such" }).length === 0,
);
check(
  "projects: title sort",
  filterProjects(projects, { ...base, sort: "title" })[0]?.title === "[Example] ML Study",
);
const related = getRelatedProjects(projects[1] ?? projects[0]!);
check(
  "projects: related excludes self",
  projects[1] ? related.every((p) => p.slug !== projects[1]!.slug) : false,
);
check("projects: slugs unique", new Set(projects.map((p) => p.slug)).size === projects.length);
{
  const first = projects[0]!;
  const last = projects[projects.length - 1]!;
  const aroundFirst = getProjectNeighbors(first);
  check("projects: neighbors wrap prev", aroundFirst.prev?.slug === last.slug);
  check("projects: neighbors next", aroundFirst.next?.slug === projects[1]?.slug);
  const aroundLast = getProjectNeighbors(last);
  check("projects: neighbors wrap next", aroundLast.next?.slug === first.slug);
}

/* Writing helpers */
check("writing: reading time min 1", readingTimeMinutes("") === 1);
check("writing: reading time scales", readingTimeMinutes("word ".repeat(450)) === 3);
const articles = listArticles();
check("writing: articles load from MDX files", articles.length >= 1);
check(
  "writing: metadata sane",
  articles.every((a) => a.title.length > 0 && a.readingTimeMinutes >= 1),
);
check(
  "writing: related excludes self",
  articles.length < 2 ||
    getRelatedArticles(articles[0]!).every((a) => a.slug !== articles[0]!.slug),
);

/* Motion tokens & stagger (Phase 9) */
check("motion: instant token", motion.duration.instant === "var(--motion-instant)");
check("motion: slower token", motion.duration.slower === "var(--motion-slower)");
check("motion: spring easing token", motion.easing.springSoft === "var(--ease-spring-soft)");
check("motion: rise tokens", motion.rise.md === "var(--rise-md)");
check("motion: stagger step 80ms", staggerDelay(2) === 160);
check("motion: stagger cap 480ms", staggerDelay(10) === 480);
check("motion: stagger negative index clamped", staggerDelay(-3) === 0);
check("motion: reduced-motion helper safe without window", prefersReducedMotion() === false);
check("motion: clamp01 bounds", clamp01(-1) === 0 && clamp01(2) === 1 && clamp01(0.5) === 0.5);
check("motion: pinned progress start", pinnedScrollProgress(0, 3000, 1000) === 0);
check("motion: pinned progress mid", pinnedScrollProgress(-1000, 3000, 1000) === 0.5);
check("motion: pinned progress end", pinnedScrollProgress(-2000, 3000, 1000) === 1);
check("motion: pinned progress short section", pinnedScrollProgress(-100, 800, 1000) === 0);

/* Scrollspy: last section whose top passed the threshold line */
check("scrollspy: none above first", activeSectionIndex([500, 1500, 2500], 315) === -1);
check("scrollspy: first passed", activeSectionIndex([100, 1500, 2500], 315) === 0);
check("scrollspy: clicked section wins at rest", activeSectionIndex([-800, 88, 1400], 315) === 1);
check("scrollspy: deep in page", activeSectionIndex([-3000, -2000, -500, 900], 315) === 2);
check("scrollspy: empty list", activeSectionIndex([], 315) === -1);

console.log(`\nAll ${passed} QA logic checks passed.`);
