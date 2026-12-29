# Deployment

Production deployment guide for this portfolio. **Nothing in this repo deploys automatically on
push** unless you connect it to a platform (below) — and no public deployment has been made from
the Sprint 8 work. Follow these steps when you're ready; approvals are yours to give.

## Platform choice: Vercel (recommended) vs Netlify

|                 | Vercel (recommended)                                                                                         | Netlify (compatible alternative)                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| Framework fit   | First-party Next.js support; App Router, SSG, server routes (`/api/contact`), OG image generation all native | Supported via `@netlify/plugin-nextjs` (configured in `netlify.toml`) |
| Preview deploys | Automatic preview URL per git branch/PR                                                                      | Deploy previews per PR (context-based)                                |
| Rollback        | Instant rollback/promotion of a previous deployment from the dashboard or CLI                                | Redeploy a previous build from the deploys list                       |
| Config in repo  | `vercel.json` (framework, install/build commands, security headers)                                          | `netlify.toml` (mirrors the above)                                    |

The site is standard Next.js output with no platform-specific server features beyond route
handlers, so either target works. Vercel is preferred because it's the framework author's
platform and previews/rollbacks are one click.

## Prerequisites

- Node ≥ 20.9 locally (CI uses Node 22), pnpm (pinned via `packageManager` in `package.json`).
- A clean `pnpm build` locally: `pnpm lint && pnpm exec tsc --noEmit && pnpm test:logic && pnpm build`.
- The environment variables below decided (see `.env.example` — names only, never commit values).

## Environment variables

| Variable                  | Scope               | Required                   | Purpose                                                                                                                           |
| ------------------------- | ------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`    | Public (build-time) | **Yes for production SEO** | Canonical origin for canonical tags, sitemap, robots, OG URLs. Without it they default to `http://localhost:3000`.                |
| `NEXT_PUBLIC_RESUME_PATH` | Public (build-time) | No (default `/resume.pdf`) | Path of the résumé file under `public/`.                                                                                          |
| `CONTACT_WEBHOOK_URL`     | Server-only secret  | For real form delivery     | HTTPS endpoint receiving the contact-form JSON POST. Unset ⇒ form validates and accepts without delivering (UI says so honestly). |
| `CONTACT_TO_EMAIL`        | Server-only         | No                         | Recipient label included in the webhook payload.                                                                                  |
| `GITHUB_TOKEN`            | Server-only secret  | No                         | Optional GitHub API token to raise rate limits. Never `NEXT_PUBLIC_`.                                                             |

Set them in the platform dashboard (Project → Settings → Environment Variables) for
Production and Preview scopes as appropriate. **Never commit `.env.local` or paste secrets
into git, CI YAML, or docs.** CI (`.github/workflows/ci.yml`) only receives dummy public
values for the build step.

## Deploy to Vercel (exact steps)

1. Push this repo to GitHub (prior approval required — not done by Sprint 8).
2. In [vercel.com](https://vercel.com/new): **Add New → Project**, import the repo.
3. Framework preset: **Next.js** (auto-detected; `vercel.json` already sets
   `installCommand: pnpm install --frozen-lockfile` and `buildCommand: pnpm build`).
4. Environment variables: add at minimum `NEXT_PUBLIC_SITE_URL` (your production origin,
   e.g. `https://your-domain.dev`). Add `CONTACT_WEBHOOK_URL` when form delivery is wanted.
5. **Deploy**. Vercel builds and assigns a production URL.
6. Verify (checklist below), then attach your domain (next section).

CLI equivalent: `npm i -g vercel` (or `pnpm dlx vercel`), `vercel --prod` from the repo root
after `vercel link`.

## Domain configuration

1. Vercel project → **Settings → Domains → Add** your domain (apex and/or `www`).
2. At your registrar/DNS host, add the record Vercel shows you:
   - Apex domain: `A` record `@ → 76.76.21.21`
   - Subdomain (`www`): `CNAME www → cname.vercel-dns.com`
     (Vercel displays the exact values per project — prefer its instructions if they differ.)
3. Wait for DNS propagation and the automatic TLS certificate (usually minutes).
4. Set `NEXT_PUBLIC_SITE_URL` to the final origin (no trailing slash), then **redeploy** so
   canonicals/sitemap/OG URLs regenerate correctly. Redirect `www` → apex (or vice versa)
   in Settings → Domains.

## Preview deployments

Every push/PR branch gets a unique preview URL automatically on Vercel (and deploy previews
on Netlify). Share the preview link for review; production only changes when you merge to the
production branch or promote a preview deployment. CI (`.github/workflows/ci.yml`) runs
lint/typecheck/tests/format/build on every push and PR before any deploy is promoted.

## Rollback

**Vercel:** Dashboard → Deployments → pick the last known-good deployment → **Promote to
Production** (instant, no rebuild). CLI: `vercel rollback` (or promote a deployment alias).
**Netlify:** Deploys → _Publish deploy_ on a previous successful build.
**Git-level (either platform):** revert with git (`git revert <sha>`), push, and let the
platform rebuild. Because builds are reproducible from `pnpm-lock.yaml`, rollback never
requires dependency surgery.

## Netlify alternative (summary)

1. New site from git in Netlify; build command and publish dir come from `netlify.toml`
   (`pnpm build` / `.next`) with `@netlify/plugin-nextjs`.
2. Add the same environment variables (Site settings → Environment variables).
3. Set `NEXT_PUBLIC_SITE_URL`, deploy, then verify with the checklist below.
   Note: the `/projects` and `/writing` index routes render on demand (searchParams) —
   supported by the Next.js runtime on both platforms.

## Post-deploy verification checklist

- [ ] `/`, `/projects`, each `/projects/<slug>`, `/writing`, each `/writing/<slug>`,
      `/style-guide` return 200; unknown paths show the branded 404.
- [ ] Canonical/OG tags use the production origin (view source); `/sitemap.xml` and
      `/robots.txt` list the production URLs; OG image loads.
- [ ] Theme toggle persists across reload; no flash on hard refresh; OS dark/light honoured.
- [ ] Command palette (Ctrl/Cmd+K): search, arrows, Enter, Escape, focus restore.
- [ ] Terminal: `help`, `projects`, `clear`, unknown command message.
- [ ] Contact form: invalid submit shows field errors; valid submit reaches your webhook
      (or shows the honest “not configured” notice if unset); honeypot/rate-limit active.
- [ ] Résumé download works (or the graceful toast if the file is later removed).
- [ ] Mobile menu, explorer filters (`?tech=` deep links), and 320px layout have no overflow.
- [ ] Security headers present (`curl -I`) — `nosniff`, `Referrer-Policy`,
      `X-Frame-Options: DENY`, `Permissions-Policy`.

## CI/CD summary

GitHub Actions (`.github/workflows/ci.yml`) on push/PR to `master`/`main`: pnpm install
(frozen lockfile, cached via `actions/setup-node`), ESLint, `tsc --noEmit`, `pnpm test:logic`
(39 pure-logic checks), Prettier check, production build. A red CI run should block merging;
deploys happen only via the platform integrations above after your explicit go-ahead.
