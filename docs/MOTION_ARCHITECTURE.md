# Motion & Interaction Architecture (Interactive Motion-First Portfolio)

Status: **approved direction; Phases 9–13 implemented (2026-12-30).**
This document is the plan required before any animation work. It supersedes the ad-hoc motion
notes in `AGENTS.md`/`DECISIONS.md` where they conflict. Phase 9 delivered: extended tokens
(`--motion-instant/slower`, `--ease-spring-soft/out-expo`, `--rise-*`), shared hooks
(`useInView`, `usePrefersReducedMotion`, `usePointerFine`, `useScrolledPast`), `Reveal`
variants (fade/slide-left/scale/clip), `StaggerGroup`/`StaggerItem`, kinetic word-mask hero
type (hidden start gated behind `html.js`), and the hero recomposition (outlined index
numeral, collaged specimen card with coordinates strip). No animation library installed.

---

## 1. Why now — audit of the current experience

The site works and is consistent, but a fresh-eyes audit confirms the "generic template" problem:

- Every section follows the same rhythm: `SectionHeading` (01…08) → `Reveal` fade-up → content.
  Three of the last four sprints reused the `Card` surface, so projects, skills, GitHub, and
  case-study ML blocks all read as "bordered box on paper".
- Motion today is a single fade/rise (`Reveal`, IO-based) + one hero parallax + hover colour
  transitions. Nothing is sequenced, nothing responds to the pointer, no scroll storytelling.
- The dot-grid background and hairline system are distinctive _tokens_ without distinctive
  _compositions_ — the layout grid is the same 12-column editorial pattern repeated.

The fix is not "more animation everywhere". It is: **distinct compositions per section, with
motion used to reveal structure and reward interaction** — the sections break their identical
rhythm at the same moment motion starts differentiating them.

## 2. Design principles (non-negotiable)

1. **Motion communicates, never decorates.** Every animation must answer: what changed, where
   did it come from, where did it go? If it only "looks alive", cut it.
2. **Tokens only.** Durations/easings/distances come from the token table (§5). No magic numbers
   in components (the one exception: physics springs inside Motion, configured from tokens).
3. **Transform + opacity first.** Frequent animations animate `transform` and `opacity` only.
   `filter: blur`, width/height, and box-shadow animations are rationed (small surfaces, short
   durations) because they trigger paint/layout work on mobile GPUs.
4. **Keyboard and touch parity.** Anything hover/pointer-driven must have a focus-visible
   equivalent; anything pointer-only (tilt, magnetic, cursor glow) is enhancement over a fully
   usable static state. No interaction may _require_ motion to be understood.
5. **Reduced motion is a first-class rendering, not a kill switch's apology.** Under
   `prefers-reduced-motion`, experiences degrade to instant/opacity-only states that still read
   as designed (see per-section matrix, §7).
6. **Performance budgets are acceptance criteria** (§10), not aspirations: bundle delta,
   main-thread listeners, and mobile behaviour are measured per phase.
7. **One exception proves restraint.** Cursor glow and magnetic buttons are desktop-only
   garnishes; they must never become the load-bearing interaction model.

## 3. Library evaluation

| Option                                                                                              | What it gives us                                                                                                                                                                                                                                | Cost                                                                                                                                                                                                        | Verdict                                                                              |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **CSS transitions/keyframes + IntersectionObserver + WAAPI** (current)                              | Reveals, hovers, parallax, progress — zero dependency, SSR-safe, tiny                                                                                                                                                                           | Orchestration (sequences, shared-element, exit animations, springs) is hand-rolled and error-prone; exit animations in React need manual state choreography                                                 | **Keep as the core engine** (~80% of motion)                                         |
| **Motion for React** (`motion` package v15.x, successor of Framer Motion; React 19 peer ✓ verified) | `whileInView` variants + stagger orchestration, spring physics (magnetic/tilt), `layoutId` shared-element nav indicator, `AnimatePresence` exits (palette/menu/toasts), `useScroll`/`useTransform` springs, `MotionConfig reducedMotion="user"` | Client components only (SSR-safe but pushes `"use client"` boundaries); bundle: full import ~50 kB+ gzip est., `LazyMotion` + `domAnimation` feature bundle materially less; must be code-split per feature | **Adopt selectively** for orchestration-heavy pieces only (§4), behind `LazyMotion`  |
| **GSAP (+ ScrollTrigger)**                                                                          | Best-in-class scroll scrubbing/timelines                                                                                                                                                                                                        | Another runtime; ScrollTrigger encourages scroll-jacking patterns we don't want; overlaps Motion's strengths                                                                                                | Reject — duplicates Motion, heavier-handed                                           |
| **Native View Transitions API / CSS scroll-driven animations (`animation-timeline`)**               | Page transitions; scroll-linked effects without JS listeners                                                                                                                                                                                    | Browser support still uneven (Safari lagging); Next.js integration is experimental                                                                                                                          | Monitor; adopt for page transitions only when support is broad (Phase 13 evaluation) |

**Decision:** hybrid. CSS/WAAPI remains the foundation (tokens, reveals, hovers, parallax,
progress). Motion for React is introduced in Phase 9 **only** for: hero entrance choreography,
shared-layout nav indicator, palette/menu/toast presence animations, magnetic buttons, and
card tilt springs — loaded via `LazyMotion`/`domAnimation` so routes that don't need it don't
pay for it. One animation library maximum; GSAP is out.

## 4. Motion token system (extends existing tokens)

Existing: `--motion-fast/base/slow` (160/260/560ms), `--ease-standard/emphasized`, durations in
`src/lib/motion.ts`. Planned additions (Phase 9):

| Token                        | Value                                     | Use                                                                          |
| ---------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------- |
| `--motion-instant`           | 120ms                                     | press feedback, chip toggles                                                 |
| `--motion-slow` → keep 560ms | entrances                                 | reveals, hero lines                                                          |
| `--motion-slower`            | 900ms                                     | image clip-reveals, sticky visual crossfades                                 |
| `--ease-out-expo`            | `cubic-bezier(.16,1,.3,1)` (= emphasized) | entrances                                                                    |
| `--ease-spring-soft`         | `cubic-bezier(.34,1.56,.64,1)` (approx.)  | magnetic return, badge pop — CSS only; real springs via Motion where adopted |
| `--rise-sm/md/lg`            | 8 / 16 / 24px                             | entrance travel distances by element size                                    |
| stagger step/cap             | 80ms / 480ms                              | `staggerDelay()` already caps at 450ms — align to 480                        |
| tilt max                     | 6° (desktop pointer-fine only)            | interactive cards                                                            |
| parallax factors             | 0.03–0.06                                 | hero/card layers; never text blocks                                          |

Rules: variants reference tokens, components reference variants. `will-change` only during an
active animation, removed after. No infinite animations except: cursor blink in terminal
(already), and a paused-by-default hero ambient layer (see §7 — must respect reduced motion
and stop off-screen via `visibilitychange`/IO).

## 5. Reusable motion components & hooks (specification)

All live under `src/components/interactions/` (client leaves) or `src/components/ui/`
(server-safe wrappers). Every component accepts the global reduced-motion behaviour for free:
CSS ones via the existing `@media (prefers-reduced-motion)` kill-switch in `globals.css`;
Motion ones via `<MotionConfig reducedMotion="user">` at the provider level.

| Primitive                           | API sketch                                                            | Notes                                                                                                                                                                                    |
| ----------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Reveal` (exists, evolves)          | `variant: fade-up \| fade \| slide-left \| clip \| scale`, `delay`    | IO once-only + 2.5s safety fallback stays. `clip` = image reveal (scale 1.06→1 + opacity). Server-safe wrapper pattern unchanged (client leaf only).                                     |
| `StaggerGroup` / `StaggerItem`      | parent `staggerChildren` token; children inherit                      | Replaces hand-passed `delay={i*90}` everywhere. Implemented with CSS custom property `--stagger-index` (no JS per item) or Motion variants where Motion is present.                      |
| `Magnetic`                          | wrapper div; `strength` 0.25–0.4                                      | Desktop `pointer:fine` only; springs back on leave. Reduced-motion: renders static children. Never wrap primary CTAs where precision clicking matters (nav links, form submit excluded). |
| `TiltCard`                          | `maxTilt=6`, `glare` optional                                         | Pointer-tracked rotateX/Y via WAAPI springs or Motion `useSpring`. Disabled on touch/coarse pointers and <768px. Content must remain fully readable at rest state.                       |
| `SpotlightCard`                     | cursor-tracking radial highlight via CSS vars (`--mx/--my`)           | Desktop only; highlight is `background` gradient at low alpha; border-beam variant uses `@property` conic-gradient rotation (progressive enhancement).                                   |
| `AnimatedBorder`                    | gradient border sweep on hover/focus-within                           | One card family only (featured projects) — rationed so it stays special.                                                                                                                 |
| `ExpandableCard`                    | button + region, `aria-expanded`, height via grid-template-rows trick | For explorer "quick facts" on cards; keyboard-first, no hover dependency.                                                                                                                |
| `ScrollProgress` (exists in header) | scaleX hairline                                                       | Keep; optionally add section ticks later.                                                                                                                                                |
| `Parallax` (exists)                 | `factor`                                                              | Extend to layers (background motif vs content), never whole text sections.                                                                                                               |
| `CursorGlow`                        | fixed div following pointer (rAF lerp)                                | Phase 13 evaluation; desktop `pointer:fine` + ≥1024px only; must not intercept clicks; can be dropped without layout change.                                                             |
| `PageTransition` shell              | View Transitions wrapper                                              | Phase 13 evaluation only (§3).                                                                                                                                                           |

Hooks: `useInView` (shared IO core extracted from `Reveal` — also used by header active
tracking), `usePrefersReducedMotion` (React state mirror of `motion.ts` helper),
`usePointerFine` (matchMedia `(pointer: fine)`), `useScrolledPast` (rAF-throttled, for
back-to-top/stickies). All scroll/pointer listeners passive + rAF-throttled + cleaned up.

## 6. Interactive card system (variants, not one card)

One shared _interaction contract_, many _compositions_:
`transition: transform/box-shadow/border-color/background` on tokens; hover lift −4px;
focus-visible mirrors hover (keyboard parity); `prefers-reduced-motion` removes transforms.

| Variant                  | Composition                                                                   | Interaction                                                                              |
| ------------------------ | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `FeaturedProjectCard`    | wide editorial row (homepage, landing)                                        | image zoom 1.03, animated border sweep, title underline draw                             |
| `ProjectCard` (explorer) | compact card, pattern/image top                                               | tilt (desktop) or static;↗ expandable quick-facts; staggered entry by grid position      |
| `BentoCell`              | assorted spans in a 6-col grid (skills/about snapshots on homepage, Phase 10) | spotlight highlight following cursor; cells have different densities — not uniform cards |
| `TimelineCard`           | experience entries                                                            | scroll-linked rail dot activation (IO `is-active`), content slides from rail             |
| `EditorialPanel`         | about/contact                                                                 | no hover theatrics; parallax inner motif only                                            |
| `LabRow` / index rows    | learning/writing                                                              | row wash + arrow slide (exists); add left-rule grow on hover/focus                       |

Badges: interactive tags already link to filtered explorer (Sprint 6) — add pressed-state
micro-scale (0.97) on active filter chips. Badges never become buttons without link semantics.

## 7. Per-section interaction matrix

Trigger abbreviations: IO = enters viewport (once), HOV = hover/focus-within, SCR = scroll,
PTR = pointer position. Mobile = <768px or touch-first behaviour. RM = reduced-motion alternative.

| Section           | Intended interaction                                                                                                                                                    | Trigger        | Behaviour                                                                       | Mobile                                       | Reduced motion                                    | Perf note                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------- |
| Global chrome     | progress hairline, active nav pill (layoutId slide), theme crossfade                                                                                                    | SCR/IO         | pill slides between links; progress scales                                      | pill static; menu presence fade              | pill static · theme instant                       | transform-only; Motion `layout` only here + palette                        |
| Hero              | kinetic headline (word-mask rise), specimen card tilt + parallax layers, ambient dot-grid drift                                                                         | load, PTR, SCR | words rise staggered 80ms; card tilts ≤4°; layers parallax 0.03/0.06            | no tilt/parallax <768; static type           | words fade instantly; no parallax/tilt; drift off | hero is LCP — animations must not delay text paint; fonts swap             |
| Introduction      | lede words fade in by line-ish chunks; fact grid stagger                                                                                                                | IO             | rise-sm stagger                                                                 | same, shorter travel                         | instant visible                                   | IO once                                                                    |
| Projects (home)   | featured rows: image clip-reveal zoom, border sweep, arrow nudge                                                                                                        | IO/HOV         | image scale 1.06→1 on enter; hover zoom settle                                  | no hover zoom; tap = case study              | clip→fade only                                    | images are CSS patterns (no decode cost) until real photos                 |
| Skills            | bento recomposition (Phase 10, replaces panel) + cell spotlight                                                                                                         | IO/PTR         | cells stagger-pop; spotlight follows cursor (desktop)                           | spotlight off; grid stacks 1–2 col           | staggered→instant; no spotlight                   | spotlight = CSS vars, no JS layout reads                                   |
| Experience        | animated timeline rail grows with scroll; sticky period labels                                                                                                          | SCR/IO         | rail scaleY progress; entries slide from rail; active dot accent                | rail left, periods above entries (no sticky) | rail static full; entries instant                 | scaleY transform; IO per entry, unobserve after                            |
| About             | inverted panel motif parallax; principles stagger                                                                                                                       | IO/SCR         | inner ring motif drifts 0.04; numbers count nothing (no fake metrics)           | panel stacks; no parallax                    | static panel                                      | one parallax layer max                                                     |
| Learning          | lab rows wash + status badge pop                                                                                                                                        | IO/HOV         | badge scale-spring on enter (desktop)                                           | wash only                                    | instant                                           | trivial                                                                    |
| Writing           | index rows arrow slide; article hero fade                                                                                                                               | IO/HOV         | as today + row left-rule grow                                                   | same                                         | instant                                           | trivial                                                                    |
| Terminal          | output lines stagger in (fast), prompt blink                                                                                                                            | type/enter     | last-output lines 40ms stagger via CSS animation-delay per line (cap 6)         | same; quick chips remain primary path        | lines appear instantly                            | prints are DOM text; cap retained output lines (e.g. 200)                  |
| GitHub            | repo rows stagger; live data fade-in on arrival                                                                                                                         | IO/load        | rows rise staggered when data lands                                             | same                                         | instant                                           | server data; no client fetch                                               |
| Contact           | panel motif parallax; form focus rails; submit loading→success check morph                                                                                              | focus/submit   | field focus border draws; button spinner→check (existing toast + status states) | same                                         | spinner→static text states                        | no layout animation; height-stable                                         |
| Projects explorer | grid stagger re-entry on filter change; card tilt/spotlight; expandable quick-facts                                                                                     | filter/HOV     | cards fade-rise 60ms stagger (cap); layout shift avoided via fixed card heights | 1-col; no tilt; expandable via tap button    | filter results instant swap                       | filtering must stay <50ms; no layout animation on filter (perceptual cost) |
| Case study        | sticky visual rail (desktop), screenshot crossfade on scroll (IO), architecture SVG stroke-draw, progressive disclosure (details/summary styled), prev/next transitions | SCR/IO/click   | visual sticks while text scrolls; diagram strokes draw once; sections reveal    | visual inline on top; diagram static         | sticky off; diagram pre-drawn; disclosures native | sticky = CSS `position: sticky` (free); SVG stroke via CSS dash (cheap)    |
| Footer            | wordmark subtle hover accent shift                                                                                                                                      | HOV            | colour only                                                                     | —                                            | —                                                 | trivial                                                                    |

Documented per-section behaviour is the contract; deviations in implementation phases must
update this table in the same PR.

## 8. Visual-distinctiveness direction (composition, paired with motion phases)

Motion alone won't fix "template-like". Paired composition changes (detailed per phase):

- **Hero:** break the centred-lede pattern — oversized index numerals, rotated specimen
  retained but re-composed as a layered collage (specimen card + coordinates strip + scroll
  cue vertical), headline word-mask reveals instead of block fades.
- **Skills:** replace the uniform panel with a bento of unequal cells (one large "build"
  cell, smaller satellite cells) — different densities, one spotlight cell.
- **Projects:** keep editorial rows on home; explorer gets a true bento mix (featured spans
  2 cols) instead of a uniform 3-col card grid.
- **Experience:** sticky left rail with period labels that pin while entries scroll (desktop).
- **About:** panel gains a large outlined monogram watermark layer (parallax) — still inverted.
- **Case studies:** two-column read with sticky visual rail (desktop), section index rail
  with progress dots (scrollspy) — reads like a technical dossier, not a blog post.

## 9. Phased implementation plan

### Phase 9 — Motion foundations + hero (no library yet)

- CSS/WAAPI core: extend tokens (§4), extract `useInView`, add `StaggerGroup/Item`, `Reveal`
  variants (`clip`, `slide-left`), hero word-mask kinetic type (CSS animation on spans,
  `aria-label` carries full headline text; spans `aria-hidden`), hero recomposition (§8).
- Acceptance: hero choreography plays once on load, invisible-without-JS fallback intact,
  320–1920px screenshots clean, no CLS (transforms only), reduced-motion = static hero.
- Tests: logic suite gains token/stagger checks; visual matrix re-shot.

### Phase 10 — Interactive cards + bento recomposition

- `TiltCard`/`SpotlightCard`/`ExpandableCard` (WAAPI/CSS-var implementations), skills bento,
  explorer bento mix, featured border-sweep. All pointer effects gated on `(pointer: fine)`.
- Acceptance: keyboard-only path reaches every action; touch devices get static cards and
  tap targets ≥44px; filter performance unchanged (<50ms).

### Phase 11 — Scroll storytelling

- Experience rail growth + sticky periods, about motif parallax, selection of one more
  parallax moment max. `useScrolledPast` hook; header pill remains CSS (Motion decision
  revisited here based on Phase 9 measurements).
- Acceptance: 60fps-proxy check (no dropped-frame jank in DevTools perf trace on throttled
  CPU), reduced-motion static.

### Phase 12 — Case-study motion

- Sticky visual rail, IO screenshot crossfades, SVG architecture stroke-draw, styled
  progressive disclosure, prev/next project navigation with transition. Motion for React
  **candidate introduced here only if** disclosure/gallery orchestration proves painful in
  CSS — decision recorded in `DECISIONS.md` before the dependency lands.
- Acceptance: reading measure uninterrupted; print/no-JS still complete (disclosures native).

### Phase 13 — Garnish evaluation (each independently droppable)

> Implemented 2026-12-30 (all phases): Magnetic hero CTA + cursor glow shipped gated
> (fine-pointer, ≥1024px, reduced-motion off); tooltips on icon controls; page transitions
> evaluated and **not** shipped (View Transitions browser support + Next experimental flag
> risk outweigh benefit today — re-evaluate when support broadens). Phase 12 gate outcome:
> **Motion for React not adopted** — sticky rail (CSS), disclosures (native `<details>`),
> diagram draw (CSS), and clip reveals covered the needs; home initial JS grew only
> ~7 KiB raw (629→636 KiB) across Phases 9–13 with zero dependency. Revisit only if a
> future interaction demonstrably needs springs/shared-layout that CSS cannot do well.

### Phase 13 — Garnish evaluation (each independently droppable)

- Magnetic buttons (desktop CTAs only), cursor glow, tooltips on icon-only controls,
  View Transitions page transitions (support-gated), palette/menu presence via Motion if adopted.
- Acceptance: each ships only with before/after bundle + interaction check; anything that
  fails the budget is removed, not tuned.

## 10. Testing strategy & performance budgets

- **Logic tests** (`pnpm test:logic`): token/stagger math, `useInView` core thresholds where
  extractable, filter behaviour unchanged by card redesigns.
- **Manual matrix per phase:** keyboard-only pass (Tab order, focus visible, Esc), touch pass
  (tap targets, no hover dependence), reduced-motion emulation (OS setting + DevTools),
  320/768/1024/1440 screenshots, both themes.
- **Budgets:** motion code adds ≤20 kB gzip to any route's initial JS (LazyMotion feature
  bundle counts); no new continuous animations; scroll listeners passive+rAF; IO observers
  unobserve after firing; no `will-change` left applied at rest; LCP element (hero text)
  never gated on animation completion.
- **Regression:** existing gates (lint/tsc/logic/build) + Sprint-7 crawl must stay green;
  bundle size diff recorded in `DECISIONS.md` per phase.

## 11. Acceptance criteria (global, all phases)

1. Every animation has a documented trigger/behaviour/mobile/RM/perf entry in §7.
2. No content is hidden without JS; nothing animates _indefinitely_ except terminal caret.
3. Keyboard and touch users can do everything pointer users can.
4. Reduced-motion rendering is designed, not broken.
5. Bundle and listener budgets (§10) measured and recorded.
6. Distinct compositions (§8) land with their motion phase — no section keeps the
   identical heading→fade→cards rhythm by the end of Phase 11.

## 12. Decisions (resolved 2026-12-30)

All three open decisions were approved as recommended by the project owner on 2026-12-30:

1. **Hybrid engine — approved.** CSS/WAAPI core now; Motion for React (`motion` package)
   introduced selectively where orchestration needs it, lazy-loaded, with a measurement
   checkpoint at Phase 12 before the dependency lands.
2. **Cursor glow / magnetic buttons — Phase 13 experiments.** Kept in scope as droppable,
   desktop-only garnish; each ships only if it passes its budget/interaction checks.
3. **Layout recompositions — approved.** Bento skills/explorer mixes and sticky rails
   (experience timeline, case-study visual rail) land with their motion phases (10–12) to
   break the repeated heading→fade→cards rhythm, alongside motion differentiation.

Implementation remains gated: no animation code lands until a phase is explicitly started.
Each phase updates this document's per-section matrix (§7) in the same change if behaviour
deviates from the plan.
