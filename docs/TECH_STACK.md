# Tech stack

Versions below were verified against the npm registry when the foundation was scaffolded (Dec 2026) and are pinned by `pnpm-lock.yaml`.

| Concern         | Choice                                                  | Notes                                                                                                                                                                                                                         |
| --------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework       | Next.js `16.5.3` (App Router, `src/app/`)               | `reactStrictMode` on; Server Components by default                                                                                                                                                                            |
| UI library      | React `19.3.x` / React DOM `19.3.x`                     | Matches Next 16 peer range (`^19.0.0`)                                                                                                                                                                                        |
| Language        | TypeScript `5.9.3`, `strict` (+ extra strict flags)     | 5.9.x is the latest line satisfying `eslint-config-next@16.5.3`'s peer range `>=4.8.4 <6.1.0`; newer majors (6.1+/7.x) are not yet supported by that config package                                                           |
| Styling         | Tailwind CSS `4.3.5` via `@tailwindcss/postcss`         | **v4, not v3** — see below                                                                                                                                                                                                    |
| Fonts           | Fraunces · Archivo · IBM Plex Mono                      | `next/font/google`, `display: swap`, CSS variables on `<body>`                                                                                                                                                                |
| Motion          | CSS/WAAPI tokens (current) · Motion for React (planned) | No animation dependency installed yet. Hybrid adopted in `docs/MOTION_ARCHITECTURE.md`: CSS core + `motion` v15 selectively via LazyMotion, gated at Phase 12                                                                 |
| Writing         | MDX (`@next/mdx`, remark-gfm, rehype-highlight)         | Files in `src/content/writing/*.mdx` + frontmatter via gray-matter; SSG at `/writing/[slug]`                                                                                                                                  |
| Contact API     | Next route handler `POST /api/contact`                  | Shared validation, honeypot, in-memory rate limit; delivery via optional `CONTACT_WEBHOOK_URL` (see `.env.example`)                                                                                                           |
| GitHub          | Public REST API, server component                       | `revalidate: 3600`, optional server-only `GITHUB_TOKEN`; renders a notice until `profile.githubUsername` is real                                                                                                              |
| Theming         | Custom provider (`src/components/theme/`)               | `data-theme` attribute, localStorage persistence, live OS-preference following, pre-paint init script (no flash); no extra dependency                                                                                         |
| PostCSS         | PostCSS `8.5.x`                                         | `postcss.config.mjs` registers `@tailwindcss/postcss` only                                                                                                                                                                    |
| Linting         | ESLint `9.39.x` + `eslint-config-next` (flat config)    | `pnpm lint` runs `eslint .`; `next lint` no longer exists in Next 16. ESLint 10.x was rejected: plugins bundled by `eslint-config-next@16.5.3` (import/jsx-a11y/react) peer-cap at ESLint ≤9 (`pnpm peers check` fails on 10) |
| Formatting      | Prettier `3.10.x`                                       | `.prettierrc.json`; `pnpm format` / `format:check`                                                                                                                                                                            |
| Package manager | pnpm `11.21.0` (`packageManager` field)                 | Lockfile committed; no npm/yarn lockfiles                                                                                                                                                                                     |
| Runtime         | Node ≥ 20.9 (`engines`)                                 | Local dev used Node 24.x                                                                                                                                                                                                      |
| Content         | Typed TS data files in `src/data/*.ts`                  | No CMS                                                                                                                                                                                                                        |
| Deployment      | Vercel (preferred), Netlify-compatible                  | Build: `pnpm build`                                                                                                                                                                                                           |
| Tests           | Not installed yet                                       | Add Vitest/Playwright with the first testable feature (see `AGENTS.md`)                                                                                                                                                       |

## Tailwind v3 vs v4 decision

- **Chosen: Tailwind CSS v4.**
- Verified compatibility: `tailwindcss@4.3.5` + `@tailwindcss/postcss@4.3.5` with Next.js `16.5.3`; the PostCSS plugin is the documented Next.js integration for v4.
- v4 is configured CSS-first (`@import "tailwindcss"` + `@theme` tokens in `src/app/globals.css`); there is deliberately no `tailwind.config.js`/`postcss.config.js` for v3-style configuration. Adding v3 now would mean adopting a legacy configuration format and giving up v4's maintained path, with no feature this portfolio needs that v3 provides.
- Revisit trigger: a required plugin that ships v3-only-compatible APIs. If that happens, record the change (and any downgrade) in `docs/DECISIONS.md` before changing dependencies.

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
