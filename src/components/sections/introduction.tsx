import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/profile";

/**
 * Professional introduction — editorial offset layout: a narrow sticky
 * index rail on the left, a large serif lede, then two text columns and
 * a ruled fact grid. Deliberately unlike the heading-led sections below.
 */
export function Introduction() {
  return (
    <section
      id="introduction"
      aria-labelledby="introduction-heading"
      className="scroll-mt-24 py-20 lg:py-24"
    >
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="flex items-center gap-3 font-mono text-label tracking-[0.14em] text-muted uppercase">
              <span className="text-accent-strong">01</span> Introduction
              <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
            </p>
          </div>
        </div>

        <div className="lg:col-span-9">
          <Reveal>
            <h2
              id="introduction-heading"
              className="max-w-3xl font-display text-h1 font-medium text-foreground"
            >
              {profile.introduction.lede}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {profile.introduction.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 110}>
                <p className="text-body-lg leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-line pt-8 lg:grid-cols-4">
              {profile.introduction.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1.5">
                  <dt className="font-mono text-label tracking-[0.14em] text-faint uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-body font-medium text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
