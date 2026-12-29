# Portfolio

Personal portfolio built with **Next.js (App Router) + React + TypeScript**, styled with **Tailwind CSS v4**. Content lives in typed TypeScript data files — no CMS.

> Status: Sprint 1 — project foundation. Portfolio sections come in later sprints.

## Quick start

Requirements: Node ≥ 20.9 and [pnpm](https://pnpm.io) (version pinned in `package.json` via `packageManager`; run with [Corepack](https://nodejs.org/api/corepack.html) or install pnpm directly).

```bash
pnpm install     # install dependencies
pnpm dev         # dev server → http://localhost:3000
```

## Scripts

| Command                  | Description                                       |
| ------------------------ | ------------------------------------------------- |
| `pnpm dev`               | Start the development server                      |
| `pnpm build`             | Production build                                  |
| `pnpm start`             | Serve the production build                        |
| `pnpm lint`              | ESLint (flat config) over the repo                |
| `pnpm exec tsc --noEmit` | Strict TypeScript check (alias: `pnpm typecheck`) |
| `pnpm format`            | Format with Prettier                              |
| `pnpm format:check`      | Check formatting without writing                  |

## Project structure

```
src/
  app/              # App Router: root layout, page, globals.css (Tailwind v4 + design tokens)
  components/
    ui/             # reusable UI primitives
    layout/         # header/nav, footer, site shell
    sections/       # page sections (composed from ui/ + data/)
  data/             # typed content files — the single source of truth for content
  lib/              # shared utilities
  hooks/            # React hooks
  types/            # shared TypeScript types
public/             # static assets
docs/               # ARCHITECTURE.md · TECH_STACK.md · DECISIONS.md
AGENTS.md           # contributor/agent instructions and conventions
```

Import alias: `@/*` → `src/*` (e.g. `@/data/projects`).

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript 5.9 (strict) · Tailwind CSS 4.3 (CSS-first, `@theme` tokens in `src/app/globals.css`) · ESLint 9 + Prettier · pnpm. See [docs/TECH_STACK.md](docs/TECH_STACK.md) for versions and the Tailwind v4 decision, and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for design.

## Deployment

Vercel (preferred, config in `vercel.json`) or Netlify (`netlify.toml`). Build command:
`pnpm build`. Copy `.env.example` to `.env.local` for local values — set at minimum
`NEXT_PUBLIC_SITE_URL` in production; contact-form delivery uses the optional
`CONTACT_WEBHOOK_URL`. Full instructions (platform setup, domains, previews, rollback,
verification checklist): [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). CI runs on GitHub Actions
(`.github/workflows/ci.yml`): install (frozen lockfile), lint, typecheck, `pnpm test:logic`,
format check, production build.

## Documentation

- [AGENTS.md](AGENTS.md) — conventions for working on this repo (architecture, TypeScript, styling, accessibility, git, security, deployment).
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · [docs/TECH_STACK.md](docs/TECH_STACK.md) · [docs/DECISIONS.md](docs/DECISIONS.md)
