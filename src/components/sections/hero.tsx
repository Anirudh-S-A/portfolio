import { Parallax } from "@/components/interactions/parallax";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/profile";

const meta: Array<{ label: string; value: string }> = [
  { label: "Role", value: profile.role },
  { label: "Based in", value: profile.location },
  { label: "Status", value: profile.status },
];

/**
 * Hero — asymmetric cover: oversized Fraunces headline on the left,
 * a rotated "specimen card" portrait placeholder on the right, and a
 * ruled meta strip along the bottom.
 */
export function Hero() {
  return (
    <section id="top" aria-label="Introduction headline">
      <Container className="grid gap-14 pt-14 pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
              {profile.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-display font-medium text-foreground">
              {profile.hero.headlineLead}{" "}
              <em className="font-light text-accent-strong italic">
                {profile.hero.headlineAccent}
              </em>{" "}
              {profile.hero.headlineRest}
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 max-w-prose text-body-lg text-muted">{profile.hero.summary}</p>
          </Reveal>
          <Reveal delay={270}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="#projects" size="lg">
                View featured work
              </Button>
              <Button href="#contact" variant="outline" size="lg">
                Get in touch
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <Reveal delay={220}>
            <Parallax factor={0.04}>
              <figure className="group rotate-1 transition-transform duration-(--motion-slow) ease-(--ease-emphasized) hover:rotate-0">
                <div
                  aria-hidden="true"
                  className="flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-lg border border-line bg-surface p-6 shadow-raised"
                >
                  <div className="flex items-start justify-between font-mono text-caption text-faint uppercase">
                    <span>Specimen — 01</span>
                    <span>[Photo]</span>
                  </div>
                  <span className="font-display text-[6.5rem] leading-none font-medium text-accent-strong">
                    {profile.initials}
                  </span>
                  <figcaption className="font-mono text-caption text-muted">
                    {profile.name} · {profile.location}
                  </figcaption>
                </div>
                <p className="mt-3 text-center font-mono text-caption text-faint">
                  Portrait placeholder — replace with a real photo in `public/`.
                </p>
              </figure>
            </Parallax>
          </Reveal>
        </div>
      </Container>

      <Container>
        <Reveal delay={120}>
          <dl className="grid gap-x-8 gap-y-5 border-t border-line pt-7 pb-4 sm:grid-cols-3">
            {meta.map((item) => (
              <div key={item.label} className="flex flex-col gap-1.5">
                <dt className="font-mono text-label tracking-[0.14em] text-faint uppercase">
                  {item.label}
                </dt>
                <dd className="text-body font-medium text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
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
