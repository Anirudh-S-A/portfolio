# Architecture

## Overview

A Next.js (App Router) portfolio site. Content is authored as typed TypeScript data files in `src/data/`; components render that data. There is no CMS, database, or API layer. The site builds to static/SSR output suitable for Vercel (preferred) or Netlify.

## Rendering model

- **App Router** (`src/app/`): `layout.tsx` owns `<html>`/`<body>`, fonts, and global CSS; `page.tsx` composes sections. Route segments are added as folders under `src/app/` in later sprints.
- **Server Components by default.** `"use client"` is added only at interactive leaves (smallest possible subtree) so static content stays server-rendered.
- Metadata is declared per-route via the `metadata` export (typed `Metadata`).

## Folder map

| Path                       | Purpose                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------ |
| `src/app/`                 | Routes, root layout, `globals.css` (Tailwind v4 entry + design tokens)               |
| `src/components/ui/`       | Reusable primitives; no knowledge of portfolio content                               |
| `src/components/layout/`   | Site shell: header/nav, footer                                                       |
| `src/components/sections/` | Page sections; compose `ui/` with data from `src/data/`                              |
| `src/data/*.ts`            | Typed content (single source of truth): profile, projects, experience, socials, etc. |
| `src/lib/`                 | Framework-agnostic helpers/constants                                                 |
| `src/hooks/`               | React hooks                                                                          |
| `src/types/`               | Shared types                                                                         |
| `public/`                  | Static assets served at the root path                                                |

Empty folders carry a `.gitkeep` until their first real file lands — no placeholder components.

## Motion & interaction architecture

See `docs/MOTION_ARCHITECTURE.md` for the full system: token-driven CSS/WAAPI core,
selective Motion-for-React adoption gate, reusable primitives (`Reveal` variants, stagger
groups, magnetic/tilt/spotlight cards), per-section interaction matrix, and Phases 9–13.
Current implementation (pre-Phase 9): CSS token transitions, IO-based `Reveal`, one hero
`Parallax`, header scroll progress — no animation dependency installed.

## Homepage composition (Sprint 3)

`src/app/page.tsx` composes `SiteHeader` + sections (`hero`, `introduction`, `projects`, `skills`, `experience`, `about`, `learning`, `writing`, `contact` in `src/components/sections/`) + `SiteFooter` (`src/components/layout/`). Each section has a distinct layout treatment (see `docs/DECISIONS.md`, 2026-12-30) but shares the SectionHeading index system (01–08) and spacing tokens. All copy, projects, skills, experience, learning, and writing entries come from typed files in `src/data/`; components contain no hard-coded personal content. Header and scroll-reveal are the only client components on the page besides the theme toggle and copy-email button.

## Project system (Sprint 4)

`src/data/projects.ts` is the project content model (see `docs/DECISIONS.md` 2026-12-30). Rendering lives in `src/components/projects/`: `ProjectVisual` (image or labelled pattern-tile fallback), `ProjectCard` (explorer results + related), `FeaturedProjects` (landing rows), `ProjectExplorer` (client search/filter/sort with live counts and empty states), and `case-study.tsx` (`CaseStudyHero`, `CaseStudyBody`, `MlCaseStudy`, `RelatedProjects` — each section renders only when its data exists). Routes: `src/app/projects/page.tsx` and `src/app/projects/[slug]/page.tsx` (SSG + metadata + `notFound()`). The homepage featured section reads the same `featuredProjects` export.

## Data flow

```
src/data/*.ts  ──typed──▶  components/sections/*  ──▶  app/page.tsx (Server Component)  ──▶  HTML
```

Data files export typed values (e.g. `type Project = {...}; export const projects: Project[] = [...]`). Components import the data and types; content changes never require component edits.

## Imports and aliases

`@/*` maps to `src/*` (both `tsconfig.json` paths and Next.js resolution). Prefer `@/data/projects` over relative paths beyond one level.

## Styling & theming

Tailwind CSS **v4** (CSS-first). `src/app/globals.css` holds the whole token system: semantic colour variables switched by `[data-theme="light"|"dark"]` (mapped to utilities via `@theme inline`), a type scale (`--text-display`…`--text-label`), radii, two elevations, motion tokens, breakpoints, and fluid gutter/section spacing. Fonts are Fraunces (display), Archivo (sans), IBM Plex Mono (labels) via `next/font/google` variables.

Theming lives in `src/lib/theme.ts` (storage key, types, pre-paint init script) and `src/components/theme/` (`ThemeProvider` — persisted explicit choice else live OS preference; `ThemeToggle` — accessible button). `app/layout.tsx` stamps `data-theme` before first paint, so there is no theme flash; a no-JS `@media (prefers-color-scheme)` fallback covers script-less rendering. Primitives live in `src/components/ui/` (Container, Button, TextLink/ArrowLink, Badge, Card suite, SectionHeading, Divider, Skeleton/Spinner/LoadingState, Reveal). `/style-guide` is the live sandbox for both themes. See `docs/DECISIONS.md` (2026-12-30) for rationale and contrast figures.

## Quality gates

`pnpm lint` (ESLint flat config via `eslint-config-next`), `pnpm exec tsc --noEmit` (strict TypeScript), and `pnpm build` must pass for any change. Formatting via Prettier (`.prettierrc.json`). No test runner yet — see `AGENTS.md` testing expectations.
