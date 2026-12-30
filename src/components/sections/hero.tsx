import { HeroCanvas } from "@/components/interactions/hero-canvas";
import { Magnetic } from "@/components/interactions/magnetic";
import Image from "next/image";
import { Parallax } from "@/components/interactions/parallax";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { StaggerGroup, StaggerItem } from "@/components/ui/stagger";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

const meta: Array<{ label: string; value: string }> = [
  { label: "Role", value: profile.role },
  { label: "Based in", value: profile.location },
  { label: "Status", value: profile.status },
];

type HeadlineSegment = { words: string[]; accent?: boolean };

const headlineSegments: HeadlineSegment[] = [
  { words: profile.hero.headlineLead.split(" ") },
  { words: profile.hero.headlineAccent.split(" "), accent: true },
  { words: profile.hero.headlineRest.split(" ") },
];

const headlineText = headlineSegments.flatMap((s) => s.words).join(" ");

/**
 * Kinetic headline: each word rises inside its own mask (CSS animation,
 * --word-index drives the 80ms stagger). The h1's aria-label carries the
 * full sentence; masked spans are aria-hidden so screen readers hear the
 * label once, cleanly. No-JS: the CSS animation still plays and settles
 * visible. Reduced-motion:(words appear immediately, see globals.css).
 */
function KineticHeadline() {
  let wordIndex = 0;
  return (
    <h1
      aria-label={headlineText}
      className="mt-6 font-display text-display font-medium text-foreground"
    >
      {headlineSegments.map((segment, si) => (
        <span key={si}>
          {segment.words.map((word, wi) => {
            const index = wordIndex++;
            return (
              <span key={`${si}-${wi}-${word}`}>
                <span className="kinetic-word" aria-hidden="true">
                  <span
                    className={cn(segment.accent && "font-light text-accent-strong italic")}
                    style={{ "--word-index": index } as React.CSSProperties}
                  >
                    {word}
                  </span>
                </span>{" "}
              </span>
            );
          })}
          {si < headlineSegments.length - 1 ? " " : null}
        </span>
      ))}
    </h1>
  );
}

/**
 * Hero (Phase 9 recomposition) — layered cover: oversized outlined index
 * numeral behind a kinetic headline, staggered summary/CTAs, and a
 * collaged specimen card (offset outline frame + coordinates strip) with
 * subtle parallax. Ruled meta strip + scroll cue along the bottom.
 */
export function Hero() {
  return (
    <section id="top" aria-label="Introduction headline" className="relative overflow-x-clip">
      <HeroCanvas />
      {/* Ambient depth: two soft accent glows drifting at different rates on scroll. */}
      <Parallax factor={0.03} className="pointer-events-none absolute top-40 -left-40">
        <span aria-hidden="true" className="block h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </Parallax>
      <Parallax factor={-0.045} className="pointer-events-none absolute top-64 -right-32">
        <span
          aria-hidden="true"
          className="block h-80 w-80 rounded-full bg-accent-subtle blur-3xl"
        />
      </Parallax>
      <Container className="relative z-10 grid gap-14 pt-14 pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24">
        <div className="relative lg:col-span-7">
          <Parallax factor={-0.025} className="relative">
            <Reveal delay={550}>
              <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
                {profile.hero.eyebrow}
              </p>
            </Reveal>

            <KineticHeadline />

            <StaggerGroup>
              <StaggerItem index={7}>
                <p className="mt-7 max-w-prose text-body-lg text-muted">{profile.hero.summary}</p>
              </StaggerItem>
              <StaggerItem index={8}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Magnetic strength={0.25}>
                    <Button href="#projects" size="lg">
                      View featured work
                    </Button>
                  </Magnetic>
                  <Button href="#contact" variant="outline" size="lg">
                    Get in touch
                  </Button>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </Parallax>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <Reveal variant="scale" delay={650}>
            <Parallax factor={0.04}>
              <TiltCard maxTilt={4}>
                <figure className="group relative rotate-1 transition-transform duration-(--motion-slow) ease-(--ease-emphasized) hover:rotate-0">
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-4 translate-y-4 rounded-lg border border-accent/40"
                    />
                    <div className="group/photo relative aspect-[4/3] overflow-hidden rounded-lg border border-line shadow-raised">
                      <Image
                        src={profile.photo}
                        alt={profile.photoAlt}
                        fill
                        priority
                        sizes="(min-width: 1024px) 420px, 90vw"
                        className="object-cover transition-transform duration-(--motion-slower) ease-(--ease-emphasized) group-hover/photo:scale-[1.04]"
                        style={{ objectPosition: "72% 38%" }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-4 left-4 rounded-full bg-black/35 px-3 py-1 font-mono text-caption tracking-[0.14em] text-white uppercase backdrop-blur-sm"
                      >
                        Specimen — 01
                      </span>
                    </div>
                  </div>
                  <figcaption className="absolute bottom-4 left-4 font-mono text-caption text-white">
                    {profile.name} · {profile.location}
                  </figcaption>
                </figure>
              </TiltCard>
            </Parallax>
          </Reveal>
        </div>
      </Container>

      <Container className="relative z-10">
        <dl className="grid gap-x-8 gap-y-5 border-t border-line pt-7 pb-4 sm:grid-cols-3">
          <StaggerGroup>
            {meta.map((item, i) => (
              <StaggerItem key={item.label} index={i}>
                <div className="flex flex-col gap-1.5">
                  <dt className="font-mono text-label tracking-[0.14em] text-faint uppercase">
                    {item.label}
                  </dt>
                  <dd className="text-body font-medium text-foreground">{item.value}</dd>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </dl>
        <div className="flex justify-center pt-2 pb-6 lg:justify-start">
          <a
            href="#introduction"
            aria-label="Scroll to introduction"
            className="font-mono text-label tracking-[0.14em] text-muted uppercase transition-colors duration-(--motion-fast) hover:text-accent-strong"
          >
            <span aria-hidden="true" className="inline-block animate-bounce">
              ↓
            </span>{" "}
            Scroll
          </a>
        </div>
      </Container>
    </section>
  );
}
