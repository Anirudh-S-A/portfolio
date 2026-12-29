# Decisions

Architecture decisions for this portfolio, with rationale. Add new decisions at the top; never silently reverse one — supersede it with a new entry.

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
