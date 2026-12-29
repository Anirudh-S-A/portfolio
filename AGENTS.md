# AGENTS.md

Instructions for AI agents and contributors working on this portfolio. Read this file first, then `docs/ARCHITECTURE.md`, `docs/TECH_STACK.md`, and `docs/DECISIONS.md` for detail.

## Project overview

A personal portfolio built with **Next.js (App Router) + React + TypeScript**, styled with **Tailwind CSS**, with content in typed TypeScript data files. No CMS. Deployed to **Vercel** (Netlify-compatible).

## Commands

Package manager is **pnpm** (pinned via `packageManager` in `package.json`; a lockfile must be committed and used — never mix npm/yarn lockfiles).

```bash
pnpm install                 # install dependencies
pnpm dev                     # development server (http://localhost:3000)
pnpm lint                    # ESLint over the whole repo
pnpm exec tsc --noEmit       # strict type checking (also: pnpm typecheck)
pnpm build                   # production build — must pass before merge/deploy
pnpm format                  # Prettier (write)
pnpm format:check            # Prettier (check only)
pnpm start                   # run the production build locally
```

Before finishing any task: run `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build`, and report the actual results. Also smoke-test `pnpm dev` when behaviour changed.

## Architecture and folder conventions

```
src/
  app/            # App Router only: layout.tsx, page.tsx, route segments, globals.css
  components/
    ui/           # small reusable primitives (buttons, links, badges…)
    layout/       # site chrome: header/nav, footer, shell
    sections/     # page sections composed from ui/ + data/ (hero, projects…)
  data/           # typed content files: src/data/*.ts (single source of truth for content)
  lib/            # shared utilities, helpers, constants (framework-agnostic)
  hooks/          # React hooks
  types/          # shared TypeScript types (plus types co-located with data where natural)
public/           # static assets served as-is (images, favicon, resume PDF…)
docs/             # ARCHITECTURE.md, TECH_STACK.md, DECISIONS.md
```

Rules:

- Routes live only in `src/app/`. Do not introduce a `pages/` directory.
- Content (text, projects, links, socials) lives in `src/data/*.ts` — never hard-code portfolio content in components. Components render; data files describe.
- No CMS and no runtime fetching of content unless a sprint explicitly approves it.
- Server Components by default. Add `"use client"` only for interactivity (event handlers, browser APIs, hooks), and push it to the smallest leaf component.
- Import with the `@/` alias (`@/components/ui/button`, `@/data/projects`). Avoid deep relative paths like `../../../`.
- Keep dependencies minimal: justify every new package (needed, maintained, no overlap with what exists). Do not install redundant packages (e.g. no icon/animation/CSS-in-JS library without an approved need).

## Component organisation

- One component per file; file name matches the component (`project-card.tsx` → `ProjectCard`; prefer kebab-case files, PascalCase components).
- `ui/` = primitives with no data knowledge. `sections/` = page compositions that read from `data/`. `layout/` = shell/navigation/footer.
- Props are typed explicitly; prefer `type` definitions next to the component or in `src/types/`.
- Default-export only page/layout components in `src/app/`; named-export everything else.
- Accessibility is part of the component contract (see below), not a later pass.

## TypeScript standards

- `strict: true` plus `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch` are enabled in `tsconfig.json` — do not weaken them.
- No `any` (use `unknown` + narrowing), no `@ts-ignore`/`@ts-expect-error` without a comment explaining why, no non-null assertions unless genuinely invariant.
- Type all data files in `src/data/` (export typed arrays/objects, e.g. `Project[]`); components consume those types.
- Use `import type` for type-only imports.
- `pnpm exec tsc --noEmit` must pass cleanly.

## Styling and design-token conventions

- **Tailwind CSS v4** (see decision below and `docs/TECH_STACK.md`). CSS-first configuration: tokens and theme customization go in `src/app/globals.css` via `@theme` — there is intentionally no `tailwind.config.js`.
- Consume design tokens as utilities (`bg-background`, `text-foreground`, `font-sans`); define new tokens (colours, fonts, spacing) in `@theme` rather than hard-coding arbitrary hex values in components. Arbitrary values only for one-offs.
- Global/reset styles only in `globals.css`. Component styling belongs in the component (Tailwind classes).
- Dark mode: respect `prefers-color-scheme` via tokens; do not scatter `dark:` overrides when a token change suffices.
- Themes are switched by `[data-theme]` on `<html>` (see `src/lib/theme.ts` + `src/components/theme/`). Never hard-code per-theme colours in components — use semantic utilities (`bg-surface`, `text-muted`, `border-line`, `text-accent-strong` for accent _text_). The live reference for every token/primitive in both themes is `/style-guide`; check new primitives there.
- Motion tokens: `--motion-fast/base/slow` + `--ease-standard/emphasized` (use `duration-(--motion-fast)`/`ease-(--ease-standard)`); entrances via `Reveal`/`animate-enter`. All animation must collapse under `prefers-reduced-motion` (handled globally in `globals.css`).
- Prettier + ESLint own formatting (`.prettierrc.json`); run `pnpm format` before committing.

### Tailwind v4 decision

Verified against the npm registry at scaffold time: Tailwind `4.3.x` with `@tailwindcss/postcss` `4.3.x` works with Next.js 16.x (`next` `16.5.3`, React `19.3.x`). v4 is the current, supported line (CSS-first config, faster builds); v3 would add a legacy `tailwind.config.js` for no benefit here. Revisit only if a required plugin is v3-only — record that in `docs/DECISIONS.md`.

## Animation guidelines

Motion is governed by `docs/MOTION_ARCHITECTURE.md` — read it before touching animation. Summary:

- Animate sparingly and purposefully (entrance, hover feedback); no gratuitous motion. Every animation needs a documented trigger/behaviour/mobile/reduced-motion/perf entry in that doc's per-section matrix.
- Prefer CSS/Tailwind transitions and transforms (`transform`, `opacity`) over layout-affecting properties. Tokens live in `globals.css` (`--motion-*`, `--ease-*`) mirrored by `src/lib/motion.ts`; components consume variants (e.g. `Reveal`), never magic numbers.
- Respect `prefers-reduced-motion`: disable or reduce animation under it, including scroll-triggered effects. Interactions must work identically by keyboard and touch; pointer-only effects (tilt, magnetic, cursor glow) are desktop enhancements over a static usable state.
- No new animation library unless an approved phase requires it. Current decision: CSS/WAAPI core + Motion for React (`motion` package) only where orchestration needs it, lazy-loaded — see the architecture doc's evaluation. Keep any library client-leaf-only and code-split.
- Performance budgets in docs/MOTION_ARCHITECTURE.md §10 (bundle delta, passive+rAF listeners, observers unobserve after firing) are acceptance criteria, not aspirations.

## Accessibility requirements (WCAG 2.2 AA target)

- Semantic landmarks (`header`, `nav`, `main`, `footer`, `section` with labelled headings); one `h1` per page; heading order never skipped for styling.
- All interactive elements keyboard-operable with a visible focus style; never remove outlines without a replacement.
- Every image/icon that conveys meaning has alt text or `aria-label`; decorative assets are hidden from AT (`alt=""` / `aria-hidden`).
- Text contrast ≥ 4.5:1 (3:1 for large text); colour is never the only means of conveying information.
- Links describe their destination; no "click here". External links that open new tabs warn appropriately.
- Forms (if/when added): labelled inputs, associated error text, focus moved to errors on submit.
- Check keyboard-only and screen-reader basics for any new section before finishing.

## Responsive design requirements

- Mobile-first: base styles target small screens; use Tailwind breakpoints (`sm:`, `md:`, `lg:`…) to enhance.
- Verify at minimum 360px, 768px, and 1440px widths — no horizontal scrolling, no clipped/overlapping content at any of them.
- Touch targets ≥ 44×44px where feasible; layout must work with zoom/text scaling.
- Images/media use responsive sizing (`next/image` with sensible `sizes`) once media exists.

## Testing expectations

- Required gates on every change: `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build` (these double as the Node/CI checks).
- No test runner is installed yet (Sprint 1 foundation). When user-facing logic or interactive components are added, add tests in the same sprint — Vitest + React Testing Library for components/units, Playwright for end-to-end (install then, don't pre-install speculatively).
- Test changes that can break: data-shape consumers, navigation, accessibility-critical interactions. Prefer testing behaviour over implementation.
- Never claim a check passed without running it; report actual output.

## Git conventions

- Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `style:`, `test:` — imperative, lowercase subject, body explains _why_.
- One logical change per commit; keep diffs reviewable.
- Branch naming: `feat/<slug>`, `fix/<slug>`, `docs/<slug>`, `chore/<slug>`.
- Commit `pnpm-lock.yaml` with dependency changes; never commit `.env*`, `node_modules/`, or `.next/`.
- Do not commit placeholder/fake content as if final; mark drafts clearly.

## Security practices

- Never commit secrets. Secrets/config live in environment variables (`.env.local`, gitignored); document required variables by name only (never values) in docs.
- No `dangerouslySetInnerHTML` without sanitisation and a written justification.
- Validate/escape any user- or CMS-adjacent input before rendering; treat `src/data/` as trusted code, not user input.
- Keep dependencies patched (`pnpm audit` before release); prefer `next/image` and built-in protections over hand-rolled HTML/media handling.
- Link out safely: `rel="noopener noreferrer"` on `target="_blank"` links.
- Add security headers via `next.config.ts` if a sprint requires them; do not weaken Next.js defaults casually.

## Deployment requirements

- **Vercel preferred**, Netlify compatible: standard Next.js output, no server-only features that would break static export expectations unless approved.
- Production build command: **`pnpm build`**; install command `pnpm install`; output handled by the platform's Next.js framework preset. Node ≥ 20.9 (see `engines`).
- A deploy is releasable only when lint, typecheck, and `pnpm build` pass locally/CI.
- No environment-specific code paths in the repo; platform config (if needed) belongs in committed `vercel.json`/`netlify.toml` only when required.

## Working agreements for agents

- Smallest change that satisfies the request; no unrequested features, pages, or refactors.
- Match existing structure, naming, and style; read files before editing them.
- If instructions here conflict with the codebase, trust the codebase and flag the discrepancy (and update `docs/DECISIONS.md` if a decision changed).
- Update `docs/DECISIONS.md` whenever a decision in it changes; update the relevant docs when conventions change.
- Environment: Node ≥ 20.9, pnpm only.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
