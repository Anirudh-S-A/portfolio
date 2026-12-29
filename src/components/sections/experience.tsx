import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";

/**
 * Experience timeline — a vertical rail with period markers. Most recent
 * role first; the rail stops at the oldest entry like a filed record.
 */
export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title={
            <span id="experience-heading">
              The record, <em className="font-light text-accent-strong italic">in order.</em>
            </span>
          }
          description="Reverse chronological. Replace the placeholder entries with real roles — scope first, adjectives last."
        />

        <ol className="relative mt-14 ml-2 border-l border-line-strong lg:ml-52">
          {experience.map((entry, i) => (
            <li key={entry.role} className="relative pb-14 pl-8 last:pb-2 sm:pl-12">
              <span
                aria-hidden="true"
                className={
                  "absolute top-2 -left-[7px] h-3.5 w-3.5 rounded-full border-2 border-background " +
                  (i === 0 ? "bg-accent shadow-raised" : "bg-line-strong")
                }
              />
              <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase lg:absolute lg:top-2 lg:-left-52 lg:w-44 lg:text-right">
                {entry.period}
              </p>
              <Reveal delay={i * 90}>
                <h3 className="font-display text-h2 font-medium text-foreground">
                  {entry.role}
                  <span className="text-muted"> · {entry.organisation}</span>
                </h3>
                <p className="mt-3 max-w-prose text-body-lg text-muted">{entry.summary}</p>
                <ul className="mt-4 flex max-w-prose flex-col gap-2">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-body text-muted">
                      <span aria-hidden="true" className="mt-0.5 text-accent-strong">
                        —
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
