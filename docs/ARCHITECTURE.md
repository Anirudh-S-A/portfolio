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

## Data flow

```
src/data/*.ts  ──typed──▶  components/sections/*  ──▶  app/page.tsx (Server Component)  ──▶  HTML
```

Data files export typed values (e.g. `type Project = {...}; export const projects: Project[] = [...]`). Components import the data and types; content changes never require component edits.

## Imports and aliases

`@/*` maps to `src/*` (both `tsconfig.json` paths and Next.js resolution). Prefer `@/data/projects` over relative paths beyond one level.

## Styling

Tailwind CSS **v4** (CSS-first). `src/app/globals.css` imports `tailwindcss` and declares design tokens in `@theme` (colours such as `--color-background`/`--color-foreground`, font families). Components use token-based utilities; dark mode follows `prefers-color-scheme` through the tokens. See `docs/TECH_STACK.md` for the v3-vs-v4 rationale and `AGENTS.md` for token conventions.

## Quality gates

`pnpm lint` (ESLint flat config via `eslint-config-next`), `pnpm exec tsc --noEmit` (strict TypeScript), and `pnpm build` must pass for any change. Formatting via Prettier (`.prettierrc.json`). No test runner yet — see `AGENTS.md` testing expectations.
