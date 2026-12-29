# Decisions

Architecture decisions for this portfolio, with rationale. Add new decisions at the top; never silently reverse one — supersede it with a new entry.

## 2026-12-30 — Motion-first direction approved; implementation phased (no code yet)

- **Decision:** adopt `docs/MOTION_ARCHITECTURE.md` as the governing plan before any animation implementation. Hybrid engine: CSS/WAAPI token core (existing) + Motion for React (`motion` v15, React 19 ✓) introduced only where orchestration needs it (hero sequencing, presence animations, springs), lazy-loaded via `LazyMotion`; GSAP rejected, View Transitions monitored.
- **Visual distinctiveness:** paired composition changes (hero collage + kinetic type, skills/explorer bento mixes, sticky experience rail, sticky case-study visual rail) land _with_ their motion phases (9–11) to break the repeated heading→fade→cards rhythm — motion alone was judged insufficient.
- **Gates:** per-section interaction matrix (trigger/behaviour/mobile/reduced-motion/perf), bundle budget ≤20 kB gzip/route delta, keyboard/touch parity, reduced-motion as a designed rendering. Phase 12 re-decides the Motion dependency with measurements before it lands.

## 2026-12-30 — Motion architecture decisions locked (owner approval)

- **Hybrid engine approved:** CSS/WAAPI token core; Motion for React (`motion` v15) selectively for orchestration (hero sequencing, presence, springs), lazy-loaded, measurement gate at Phase 12 before the dependency lands.
- **Garnish in scope as experiments:** magnetic buttons / cursor glow evaluated in Phase 13 (desktop-only, droppable).
- **Recompositions approved:** bento skills/explorer mixes and sticky rails (experience, case-study visuals) land with Phases 10–12 alongside motion, per `docs/MOTION_ARCHITECTURE.md` §12. No animation code implemented yet — phases start on explicit go-ahead.

## 2026-12-30 — Phase 9 motion foundations implemented

- Tokens extended (`--motion-instant/slower`, `--ease-spring-soft`, `--rise-sm/md/lg`); `staggerDelay` aligned to 80ms/480ms. Hooks extracted: `useInView` (shared by `Reveal`), `usePrefersReducedMotion`, `usePointerFine`, `useScrolledPast`.
- `Reveal` gained variants (fade, slide-left, scale, clip via `data-variant`); `StaggerGroup` (display:contents) + `StaggerItem` replace hand-passed delays at hero call sites.
- Hero recomposed: word-mask kinetic headline (CSS animation, `aria-label` carries the sentence, spans `aria-hidden`; hidden start gated behind `html.js` so no-JS/reduced-motion render static text), outlined "01" numeral layer, collaged specimen card with offset frame + coordinates strip.
- Verified: 47 logic checks (incl. token/stagger), lint/tsc/build pass; screenshots 320/768/1440/1920 clean (no-JS settled states inspected; JS captures show choreography start state due to screenshot timing). No dependency added.

## 2026-12-30 — Reference-site techniques adopted (me-wi-site analysis)

- **Reference decoded** (served bundles/CSS): Next.js + **Lenis** smooth scroll, Framer Motion `useScroll` for a pinned horizontal work track, CSS hero cascade, sticky stack-gauge skills, scroll-lit path timeline, ghost numerals, ground-sheet section tones, native `<dialog>` mobile menu, Sonner-style toasts, intro loader gate.
- **Adopted:** Lenis (native-scroll based, reduced-motion off, `data-lenis-prevent` on nested scrollers, anchor routing with header offset); pinned horizontal featured-work track (desktop) with static-column fallbacks for mobile/reduced-motion/no-JS (`html:not(.js)` CSS); sticky stacking skill panels; brief JS-only intro loader (≤~1.1s, progress tied to window load, skipped for reduced-motion/no-JS); larger italic ghost numerals; ground-sheet bands on Skills/Writing.
- **Not adopted:** pixel-cat mascot (brand-specific), Motion for React (gate from Phase 12 stands — CSS/WAAPI covered the track/stacking scrub), reference-style full-page loader gating (ours caps at ~1.1s and never renders without JS).

## 2026-12-30 — Scroll-scrub pass (owner feedback: page felt statically complete)

- **Root cause found:** `useInView`'s 2.5s timed fallback revealed _every_ below-fold element ~2.5s after page load, silently defeating scroll reveals for anyone scrolling slowly. Fallback removed — IO-only reveals (legacy browsers get a rect-check on scroll); JS-disabled/reduced-motion rendering unchanged.
- **Added continuous scroll-scrubbed motion** (`src/components/interactions/scroll-scrub.tsx`): heading hairlines draw as headings enter, project/case visuals drift inside their frames via `ProjectVisual parallax`, ghost section words (WORK/RECORD) drift horizontally (`Parallax axis="x"`), hero numeral parallax. All rAF-throttled transform writes; disabled under reduced-motion.
- Reveal travel increased to `--rise-lg` (24px) for a more perceptible entrance.

## 2026-12-30 — Phases 10–13 implemented; Motion library gate resolved (not adopted)

- **Phase 10:** `TiltCard` + `SpotlightCard` (pointer-fine gated, CSS-var highlight), expandable quick-facts on project cards, featured animated-border beam (conic `@property` sweep, hover/focus only), skills bento + explorer first-card bento span.
- **Phase 11:** experience timeline with scroll-progress rail fill (scaleY, rAF), sticky period labels (desktop), entry dot activation + slide-left reveals; About monogram watermark parallax; `BackToTop` on `useScrolledPast`.
- **Phase 12:** case-study dossier layout — sticky visual/meta rail beside the text column (stacked on mobile), screenshot/visualisation clip-reveals, SVG architecture diagram with CSS stroke-draw, native `<details>` progressive disclosure, prev/next project navigation. **Library gate: Motion for React NOT adopted** — CSS/WAAPI covered every need; home initial JS 629→636 KiB raw across Phases 9–13 (+~7 KiB, no dependency). Revisit only on demonstrated need.
- **Phase 13:** magnetic hero CTA + cursor glow (both fine-pointer/≥1024px-or-desktop gated, reduced-motion off, droppable); tooltips on icon controls (visual-only, triggers keep aria-labels). Page transitions evaluated and deferred (support/flag maturity).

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
