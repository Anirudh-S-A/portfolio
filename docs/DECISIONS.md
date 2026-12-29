# Decisions

Architecture decisions for this portfolio, with rationale. Add new decisions at the top; never silently reverse one — supersede it with a new entry.

## 2026-12-30 — Motion-first direction approved; implementation phased (no code yet)

- **Decision:** adopt `docs/MOTION_ARCHITECTURE.md` as the governing plan before any animation implementation. Hybrid engine: CSS/WAAPI token core (existing) + Motion for React (`motion` v15, React 19 ✓) introduced only where orchestration needs it (hero sequencing, presence animations, springs), lazy-loaded via `LazyMotion`; GSAP rejected, View Transitions monitored.
- **Visual distinctiveness:** paired composition changes (hero collage + kinetic type, skills/explorer bento mixes, sticky experience rail, sticky case-study visual rail) land _with_ their motion phases (9–11) to break the repeated heading→fade→cards rhythm — motion alone was judged insufficient.
- **Gates:** per-section interaction matrix (trigger/behaviour/mobile/reduced-motion/perf), bundle budget ≤20 kB gzip/route delta, keyboard/touch parity, reduced-motion as a designed rendering. Phase 12 re-decides the Motion dependency with measurements before it lands.

## 2026-12-30 — Functional integrations (Sprint 6)

- **Contact form:** shared validation (`src/lib/contact.ts`, used by both client form and `POST /api/contact`), honeypot trap, per-IP in-memory rate limit (5/10 min; per-instance on serverless — documented caveat), and configuration-driven delivery via `CONTACT_WEBHOOK_URL` (any HTTPS JSON endpoint; unset ⇒ validated-and-accepted with `delivered:false`, which the UI states honestly rather than claiming a send). No vendor SDK, no secrets in code; env names only in `.env.example`.
- **Résumé:** path configurable via `NEXT_PUBLIC_RESUME_PATH` (default `/resume.pdf`, placeholder file shipped). `downloadResume()` HEAD-checks first — missing files produce a toast explaining the problem instead of a 404 download. Used by the command palette and footer.
- **GitHub:** NOT in the originally approved architecture (typed local data, no runtime fetching), so it is implemented as an _optional, degradable_ server component: public profile + 6 most-recent repos, `next.revalidate: 3600` caching, optional server-only `GITHUB_TOKEN`, and graceful placeholder/failure cards. It activates only when `profile.githubUsername` is a real username in `src/data/profile.ts`. Parsing is pure/testable in `src/lib/github.ts`.
- **Writing:** MDX via `@next/mdx` (remark-gfm + rehype-highlight), files in `src/content/writing/*.mdx` with gray-matter frontmatter (title/description/date/tags/draft), reading time from word count, tag filtering at `/writing`, related articles by shared tags, SSG article pages at `/writing/[slug]`. This supersedes the Sprint-3 typed-placeholder `writing.ts` (deleted). Two clearly-labelled template articles ship so the pipeline is exercisable; no database/CMS.

## 2026-12-30 — Advanced interactions (Sprint 5)

- **Motion solution:** the existing CSS-token system (durations/easings as variables, `Reveal`, keyframes) remains the only animation engine — no animation library was justified. `src/lib/motion.ts` mirrors the tokens + `staggerDelay`/`prefersReducedMotion` helpers as the reusable variant layer. Everything collapses under `prefers-reduced-motion` (global CSS + JS checks).
- **Command palette** (`src/components/interactions/command-palette.tsx`): Ctrl/Cmd+K (both modifiers accepted) or the header search button; accessible combobox (`role=dialog/combobox/listbox/option`, `aria-activedescendant`, arrow keys, Enter, Escape, focus restore, backdrop click). Catalogue + filtering are pure logic in `src/lib/command-commands.ts`. Commands: the 9 specified; résumé downloads `/resume.pdf` (placeholder PDF until a real one replaces it).
- **Terminal** (homepage "Side quest" section): commands resolve through a fixed allow-list in `src/lib/terminal-commands.ts` over the same data files — input is never evaluated or shelled. Supports help/about/projects/skills/experience/contact/clear, ↑↓ history, quick-run chips for touch, `role=log` output.
- **Micro-interactions:** toast system (`ToastProvider`, used by copy-email/palette), `Button loading` state (spinner + `aria-busy`, used by copy-email), interactive technology tags linking to a pre-filtered explorer (`?tech=`/`?category=`, server-rendered initial filter), route `loading.tsx` skeletons for project pages, floating back-to-top, and one subtle parallax (hero specimen, factor 0.04, rAF-throttled, reduced-motion disabled).
- **Evaluated and rejected for now:** custom cursor effects and 3D elements (mobile-hostile, performance risk, low communicative value here); animated diagrams beyond the existing pattern tiles (no real architecture data to depict yet). Revisit when real project content/assets exist.
- **Testing note:** pure logic (palette filtering, terminal resolver incl. injection-shaped inputs, project filtering) is executed via Node type-stripping tests; visual surfaces were screenshot-tested at 1440/768/390px. Live keystroke automation was not available in this environment (headless Firefox snap BiDi handshake fails; no X tools), so palette/terminal keyboard flows are verified by logic tests + code-level combobox pattern, not by simulated keystrokes — worth a manual 30-second check in a real browser.

## 2026-12-30 — Project explorer and case-study system (Sprint 4)

- **Content model:** `src/data/projects.ts` — one `Project` type carrying slug, summary/description, category, year (+label), role, technologies, thumbnail/screenshots (`ProjectMedia`, `src` optional), GitHub/live URLs (optional), featured flag, and optional case-study fields (problem, motivation, architecture, implementation, challenges→solutions pairs, results, lessons, future improvements) plus an optional `ml` block (datasets, model architecture, training, metrics table, visualisations, results). Sections render only when their data exists; missing images render labelled pattern tiles via `ProjectVisual` (real images via `next/image`).
- **Verified-only rule:** the three shipped entries are `status: "example"` templates, labelled "Template" in every UI surface — they exist so the explorer/filters/case-study layout are exercisable. Real projects replace them and flip to `"verified"`; nothing presented as real may carry invented metrics or links.
- **Routes:** `/projects` (featured editorial rows + client explorer with search/category/technology filters, sorting, live counts, empty states) and `/projects/[slug]` (SSG via `generateStaticParams`, per-project metadata, 404 for unknown slugs). `ProjectCard` is shared by explorer results and related recommendations (same category first, then newest). Homepage featured rows now read `featuredProjects` from the same model.
- **Navigation:** header/footer section links became absolute (`/#introduction`…) so the shared chrome works from subpages; scroll-reveal/active-section observers no-op gracefully where sections are absent.

## 2026-12-30 — Homepage composition and content model (Sprint 3)

- **Content:** all copy/personal details live in typed files under `src/data/` (`profile`, `navigation`, `projects`, `skills`, `experience`, `learning`, `writing`). Missing personal details are obvious `[bracketed]` placeholders; no metrics, outcomes, or achievements are invented. Optional URLs (`liveUrl`, `codeUrl`, writing `href`) are omitted until real — the UI hides dead links instead of rendering `#`.
- **Section identities (deliberately unlike each other):** hero = asymmetric cover with rotated portrait-placeholder specimen card + ruled meta strip; introduction = sticky index rail + serif lede + fact grid; projects = alternating editorial rows with CSS pattern tiles (dots/lines/grid/rings); skills = ruled "instrument panel" rows, no proficiency scores; experience = vertical timeline rail; about = inverted ink panel (token inversion via `bg-foreground`/`text-background`, flips correctly in both themes); learning = compact lab-note rows with status badges; writing = bibliographic index table; contact = accent-tinted panel with oversized type + copy-email interaction.
- **Motion/interaction:** `Reveal` is now an IntersectionObserver client component (hidden state only under `html.js`, instant under `prefers-reduced-motion`); header highlights the active section (`aria-current`), shows scroll progress, and has an accessible mobile disclosure menu. Smooth scrolling via CSS `scroll-behavior` + `scroll-padding-top` for the sticky header.
- **Imagery:** no photos/stock yet — pattern tiles and monogram placeholders stand in, clearly captioned, to be replaced in `public/` later.

## 2026-12-30 — Design-system identity and theming (Sprint 2)

- **Identity:** "field notebook / cartographic index" — warm bone paper (`#F3EFE6`), warm ink (`#171512`), one vermilion signal (`#D93A0E` light / `#FF5C28` dark), faint dot-grid page background, hairline rules, mono index labels. Serif display: **Fraunces**; sans: **Archivo**; mono: **IBM Plex Mono** (all via `next/font/google`).
- **Theming:** semantic CSS variables switched by `[data-theme]` on `<html>`; `@theme inline` maps them to Tailwind utilities. Explicit user choice persists in `localStorage` (`portfolio-theme`); otherwise the OS `prefers-color-scheme` is followed live. An inline pre-paint script in `layout.tsx` stamps the theme (no flash); crossfade transitions enable only after first paint (`html.theme-ready`). No `next-themes` dependency — the ~120-line provider covers the requirement.
- **Tokens:** type scale (`--text-display`…`--text-label`), radius `xs–xl`, two elevations (`shadow-raised`, `shadow-overlay`), motion (`--motion-fast/base/slow`, `--ease-standard/emphasized`), breakpoints `xs 480 · sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536`, fluid `--spacing-gutter`/`--spacing-section`. All motion collapses under `prefers-reduced-motion`.
- **Verified contrast (WCAG AA):** ink/bone ≈15.9:1, muted/bone ≈5.5:1, white/accent ≈4.6:1, dark-ink/dark-accent ≈6.1:1, dark accent text on dark bg ≈6.1:1. Light-mode accent _text_ uses `--accent-strong` (`#A82A07`, ≈6.1:1).
- **Sandbox:** `/style-guide` renders every token/primitive live in both themes.

## 2026-12-29 — Tailwind CSS v4 (CSS-first), not v3

- **Decision:** Tailwind CSS `4.3.x` via `@tailwindcss/postcss`; theme/tokens in `src/app/globals.css` using `@theme`. No `tailwind.config.js`.
- **Verified:** `tailwindcss@4.3.5`/`@tailwindcss/postcss@4.3.5` are compatible with Next.js `16.5.3` (checked peer/registry metadata at scaffold time).
- **Why:** v4 is the current supported line and the documented Next.js integration; v3 would require legacy JS config for no needed benefit.
- **Revisit if:** a required plugin is v3-only.

## 2026-12-29 — TypeScript pinned to 5.9.x

- **Decision:** `typescript@^5.9.3` despite newer majors (6.1+/7.x) existing.
- **Why:** `eslint-config-next@16.5.3` declares peer `typescript >=4.8.4 <6.1.0`. 5.9.3 is the newest satisfying release. Upgrade when `eslint-config-next` widens its range.

## 2026-12-29 — Approved stack and content model

- Next.js + React + TypeScript, App Router in `src/app/`, pnpm, Tailwind CSS.
- Content: typed TypeScript data files in `src/data/*.ts`. **No CMS.**
- Deployment: Vercel preferred, Netlify compatible. Production build: `pnpm build`.
- Linting: ESLint flat config (`eslint .`); formatting: Prettier. No test runner in Sprint 1 (added with first testable feature).

## 2026-12-29 — ESLint pinned to 9.x

- **Decision:** `eslint@^9.39.5`, not the latest 10.x.
- **Why:** `pnpm peers check` fails on ESLint 10 — `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, and `eslint-plugin-react` (bundled via `eslint-config-next@16.5.3`) declare peer ranges capped at ESLint 9. Upgrade when those plugins support ESLint 10.

## 2026-12-29 — Manual minimal scaffold

- **Decision:** Hand-written `package.json` + configs instead of `create-next-app` output.
- **Why:** Keeps dependencies to the necessary set only (no template extras), exact versions under our control, and no placeholder example code from the template.
