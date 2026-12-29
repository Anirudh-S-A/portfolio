import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { learning, type LearningStatus } from "@/data/learning";

const statusVariant: Record<LearningStatus, "accent" | "neutral" | "outline"> = {
  Building: "accent",
  Exploring: "neutral",
  Reading: "outline",
};

/**
 * Currently learning / exploring — a compact lab notebook. Denser and
 * quieter than the surrounding sections on purpose: a working log,
 * not a highlight reel.
 */
export function Learning() {
  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="scroll-mt-24 py-20 lg:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              index="06"
              eyebrow="Currently learning"
              title={
                <span id="learning-heading">
                  Open <em className="font-light text-accent-strong italic">loops.</em>
                </span>
              }
              description="What currently has attention — kept short, current, and honest. Update src/data/learning.ts as answers arrive."
            />
          </div>

          <div className="lg:col-span-8">
            <ol>
              {learning.map((entry, i) => (
                <Reveal key={entry.topic} delay={i * 90}>
                  <li className="group grid gap-3 border-t border-line py-6 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_1fr_auto] sm:items-baseline sm:gap-6">
                    <span
                      aria-hidden="true"
                      className="hidden font-mono text-caption text-faint sm:block"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-h3 font-medium text-foreground transition-colors duration-(--motion-fast) group-hover:text-accent-strong">
                        {entry.topic}
                      </h3>
                      <p className="mt-1.5 max-w-prose text-body text-muted">{entry.note}</p>
                    </div>
                    <Badge variant={statusVariant[entry.status]}>{entry.status}</Badge>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
