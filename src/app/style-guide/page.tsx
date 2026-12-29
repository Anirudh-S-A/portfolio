import type { Metadata } from "next";
import { Magnetic } from "@/components/interactions/magnetic";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { TiltCard } from "@/components/ui/tilt-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Divider } from "@/components/ui/divider";
import { ArrowLink, TextLink } from "@/components/ui/link";
import { LoadingState, Skeleton, Spinner } from "@/components/ui/loading";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  alternates: { canonical: "/style-guide" },
  title: "Style guide — Design system",
  description:
    "Live sandbox for the portfolio design system: tokens, themes, type, and primitives.",
};

/** [token utility label, CSS variable] — rendered with inline var() so both themes show. */
const colourTokens: Array<[string, string]> = [
  ["background", "--background"],
  ["surface", "--surface"],
  ["surface-raised", "--surface-raised"],
  ["surface-sunken", "--surface-sunken"],
  ["foreground", "--foreground"],
  ["muted", "--muted"],
  ["line", "--line"],
  ["line-strong", "--line-strong"],
  ["accent", "--accent"],
  ["accent-strong", "--accent-strong"],
];

const motionTokens: Array<[string, string]> = [
  ["--motion-fast", "160ms · hover, presses"],
  ["--motion-base", "260ms · theme, cards"],
  ["--motion-instant", "120ms · press & toggles"],
  ["--motion-slow", "560ms · entrances"],
  ["--motion-slower", "900ms · clip reveals, kinetic type"],
  ["Kinetic type", "word-mask rise · hero headline (aria-label carries text)"],
  ["Stagger", "80ms step · 480ms cap · StaggerGroup/Item"],
  ["--ease-standard", "cubic-bezier(.22, 1, .36, 1)"],
  ["--ease-emphasized", "cubic-bezier(.16, 1, .3, 1)"],
  ["Reveal", "IntersectionObserver fade/rise, 2.5s safety fallback"],
  ["Ctrl/⌘ + K", "Command palette · combobox, arrows + Enter + Esc"],
  ["Toast", "Auto-dismiss 3.6s · copy email, theme, résumé"],
  ["Parallax", "Factor 0.04 · hero specimen only, reduced-motion off"],
  ["Back-to-top", "Appears after 640px · smooth unless reduced-motion"],
];

function Swatch({ name, variable }: { name: string; variable: string }) {
  return (
    <figure className="flex flex-col gap-2.5">
      <div
        aria-hidden="true"
        className="h-16 rounded-md border border-line"
        style={{ backgroundColor: `var(${variable})` }}
      />
      <figcaption className="font-mono text-caption text-muted">
        {name}
        <span className="block text-faint">{variable}</span>
      </figcaption>
    </figure>
  );
}

export default function StyleGuidePage() {
  return (
    <main id="main-content" className="pb-section">
      <Container className="flex items-center justify-between gap-4 py-6">
        <p className="font-mono text-label tracking-[0.14em] text-muted uppercase">
          Sandbox — Sprint 02
        </p>
        <div className="flex items-center gap-3">
          <ArrowLink href="/">Back to index</ArrowLink>
          <ThemeToggle />
        </div>
      </Container>

      <Container className="flex flex-col gap-6 pt-10 pb-16">
        <Reveal>
          <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
            Style guide · Design system
          </p>
        </Reveal>
        <Reveal delay={90}>
          <h1 className="max-w-4xl font-display text-display font-medium">
            Field notebook, <em className="font-light italic">not template.</em>
          </h1>
        </Reveal>
        <Reveal delay={180}>
          <p className="max-w-prose text-body-lg text-muted">
            Warm paper and ink, a single vermilion signal, hairline rules, mono index labels, and a
            serif with opinions. Everything below is a live token or primitive — toggle the theme
            and watch the system, not a screenshot.
          </p>
        </Reveal>
      </Container>

      <Container className="flex flex-col gap-section">
        {/* 01 — Colour */}
        <section id="colour" aria-labelledby="colour-heading" className="scroll-mt-10">
          <SectionHeading
            index="01"
            eyebrow="Colour tokens"
            title={
              <span id="colour-heading">
                Two weathers, <em className="font-light text-accent-strong italic">one ink.</em>
              </span>
            }
            description="Semantic tokens switch with [data-theme]. Text pairings meet WCAG AA: ink on bone ≈ 15.9:1, muted on bone ≈ 5.5:1, white on accent ≈ 4.6:1, ink on dark accent ≈ 6.1:1."
          />
          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {colourTokens.map(([name, variable]) => (
              <Swatch key={variable} name={name} variable={variable} />
            ))}
          </div>
          <p className="mt-6 font-mono text-caption text-faint">
            Accent is a signal, not a wash — used sparingly: focus, primary action, index marks.
          </p>
        </section>

        {/* 02 — Typography */}
        <section aria-labelledby="type-heading">
          <SectionHeading
            index="02"
            eyebrow="Typography"
            title={<span id="type-heading">Fraunces speaks, Archivo explains.</span>}
            description="Display serif (Fraunces) for voice, grotesk (Archivo) for reading, IBM Plex Mono for index labels. Scale tokens: display / h1 / h2 / h3 / body-lg / body / small / caption / label."
          />
          <div className="mt-10 flex flex-col gap-8 rounded-lg border border-line bg-surface p-6 shadow-raised sm:p-10">
            <p className="font-display text-display leading-none font-medium">
              Display <em className="font-light italic">italic</em>
            </p>
            <p className="font-display text-h1 font-medium">Heading one — the quick brown fox</p>
            <p className="font-display text-h2 font-medium">Heading two, measured and calm</p>
            <p className="font-display text-h3 font-medium">Heading three for cards and lists</p>
            <p className="max-w-prose text-body-lg text-muted">
              Body-lg for ledes: generous leading, a measure that invites reading rather than
              scanning. Aa Bb Cc 0123456789.
            </p>
            <p className="max-w-prose text-body text-muted">
              Body copy at 1rem/1.65. Sentence rhythm matters; the quick brown fox jumps over the
              lazy dog, and the pagination of this paragraph proves the measure holds at small
              widths too.
            </p>
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
              <span className="text-small text-muted">Small · 0.875rem</span>
              <span className="text-caption text-muted">Caption · 0.75rem</span>
              <span className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                Label · mono index
              </span>
            </div>
          </div>
        </section>

        {/* 03 — Actions */}
        <section aria-labelledby="actions-heading">
          <SectionHeading
            index="03"
            eyebrow="Buttons, links, badges"
            title={<span id="actions-heading">Small moves, clearly meant.</span>}
            description="160ms standard easing on hover/press. Primary is the only filled accent; everything else stays paper and ink."
          />
          <div className="mt-10 flex flex-col gap-10 rounded-lg border border-line bg-surface p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-4">
              <Button>Primary action</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button href="/style-guide#cards" variant="outline">
                Anchor button →
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Magnetic>
                <Button size="lg">Magnetic (desktop hover)</Button>
              </Magnetic>
              <div className="w-56">
                <TiltCard>
                  <div className="rounded-lg border border-line bg-surface-raised p-5 shadow-raised">
                    <p className="font-mono text-caption tracking-[0.14em] text-accent-strong uppercase">
                      TiltCard
                    </p>
                    <p className="mt-1.5 text-small text-muted">
                      Hover (fine pointer) — static on touch/reduced-motion.
                    </p>
                  </div>
                </TiltCard>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <TextLink href="/style-guide">An inline text link</TextLink>
              <ArrowLink href="/style-guide">Arrow link</ArrowLink>
              <ArrowLink href="https://vercel.com" target="_blank" rel="noopener noreferrer">
                External (new tab)
              </ArrowLink>
            </div>
            <div className="flex flex-wrap gap-3">
              <Badge variant="accent">Signal</Badge>
              <Badge>Neutral</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="accent">● Live token</Badge>
            </div>
          </div>
        </section>

        {/* 04 — Surfaces */}
        <section id="cards" aria-labelledby="cards-heading" className="scroll-mt-10">
          <SectionHeading
            index="04"
            eyebrow="Cards & surfaces"
            title={<span id="cards-heading">Paper, raised one degree.</span>}
            description="Radius scale xs–xl (4→28px). Elevation is two steps only — raised and overlay — and mostly replaced by hairline borders."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                  A — Flat
                </p>
                <CardTitle>Border does the work</CardTitle>
              </CardHeader>
              <CardContent>
                Default card: hairline border, surface fill, no shadow. The dot-grid page background
                stays visible around it.
              </CardContent>
            </Card>
            <Card interactive>
              <CardHeader>
                <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                  B — Interactive
                </p>
                <CardTitle>Lift, briefly</CardTitle>
              </CardHeader>
              <CardContent>
                Hover lifts 4px and deepens elevation over 260ms. Reserved for clickable cards.
              </CardContent>
              <CardFooter>
                <ArrowLink href="/style-guide#loading">See loading states</ArrowLink>
              </CardFooter>
            </Card>
            <Card className="bg-surface-raised shadow-overlay">
              <CardHeader>
                <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                  C — Overlay
                </p>
                <CardTitle>Maximum elevation</CardTitle>
              </CardHeader>
              <CardContent>
                The deepest shadow in the system — for popovers and dialogs, never decoration.
              </CardContent>
              <CardFooter>
                <Badge variant="outline">shadow-overlay</Badge>
              </CardFooter>
            </Card>
          </div>
          <div className="mt-8 flex flex-wrap gap-3" aria-label="Radius scale">
            {(
              [
                "rounded-xs",
                "rounded-sm",
                "rounded-md",
                "rounded-lg",
                "rounded-xl",
                "rounded-full",
              ] as const
            ).map((r) => (
              <span
                key={r}
                className={`inline-flex h-12 w-20 items-center justify-center border border-line-strong bg-surface font-mono text-caption text-muted ${r}`}
              >
                {r}
              </span>
            ))}
          </div>
        </section>

        {/* 05 — Headings, dividers, loading */}
        <section id="loading" aria-labelledby="loading-heading" className="scroll-mt-10">
          <SectionHeading
            index="05"
            eyebrow="Dividers & loading"
            title={<span id="loading-heading">Rules, and waiting well.</span>}
          />
          <Divider className="my-10" />
          <Divider label="Finis" className="my-10" />
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Skeleton</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3" aria-hidden="true">
                <Skeleton className="h-5 w-2/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-3/5" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Spinner & state</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-start gap-6">
                <Spinner label="Fetching index" />
                <p className="text-small text-muted">
                  Spinner announces via role=&quot;status&quot;; skeletons are aria-hidden.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-6 rounded-lg border border-line bg-surface">
            <LoadingState label="Loading sandbox" />
          </div>
        </section>

        {/* 06 — Motion & system notes */}
        <section aria-labelledby="motion-heading">
          <SectionHeading
            index="06"
            eyebrow="Motion tokens"
            title={<span id="motion-heading">Fast hands, calm entrances.</span>}
            description="Two easings, three durations. Entrances rise 14px over 560ms (staggered via Reveal). Everything collapses under prefers-reduced-motion."
          />
          <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {motionTokens.map(([token, value]) => (
              <li key={token} className="flex flex-col gap-1 bg-surface p-5">
                <code className="font-mono text-small text-accent-strong">{token}</code>
                <span className="text-small text-muted">{value}</span>
              </li>
            ))}
            <li className="flex flex-col gap-1 bg-surface p-5">
              <code className="font-mono text-small text-accent-strong">breakpoints</code>
              <span className="text-small text-muted">
                xs 480 · sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536 (mobile-first)
              </span>
            </li>
          </ul>
          <p className="mt-6 max-w-prose text-body text-muted">
            Theme behaviour: persisted explicit choice wins, otherwise the OS preference is followed
            live. The inline init script stamps <code className="font-mono">data-theme</code> before
            first paint, so neither theme flashes. Keyboard focus uses a 2px accent-strong outline
            in both themes.
          </p>
        </section>
      </Container>

      <Container className="pt-section">
        <Divider label="End of sandbox" />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-caption text-faint">
            Sprint 02 · Design system — sections of the real site arrive in later sprints.
          </p>
          <ArrowLink href="/">Back to index</ArrowLink>
        </div>
      </Container>
    </main>
  );
}
