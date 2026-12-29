import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projectTechnologies } from "@/data/projects";
import { skills } from "@/data/skills";
import { cn } from "@/lib/cn";

/**
 * Technical skills — an instrument panel, not cards: ruled rows on a
 * sunken panel, group title + orientation note on the left, the toolkit
 * as a quiet inline index on the right.
 */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Technical skills"
          title={
            <span id="skills-heading">
              The bench, <em className="font-light text-accent-strong italic">itemised.</em>
            </span>
          }
          description="Grouped by what each tool is for. Proficiency bars and percentages are deliberately absent — they expire fast and say little."
        />

        <Reveal delay={100}>
          <div className="mt-12 overflow-hidden rounded-lg border border-line bg-surface-sunken/60">
            {skills.map((group, i) => (
              <div
                key={group.title}
                className={cn(
                  "grid gap-4 border-b border-line p-6 last:border-b-0 sm:p-8 lg:grid-cols-[16rem_1fr] lg:gap-10",
                  i === 0 && "bg-surface",
                )}
              >
                <div>
                  <h3 className="flex items-baseline gap-3 font-display text-h3 font-medium text-foreground">
                    <span aria-hidden="true" className="font-mono text-caption text-accent-strong">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {group.title}
                  </h3>
                  <p className="mt-2 text-small text-muted">{group.note}</p>
                </div>
                <ul
                  aria-label={`${group.title} skills`}
                  className="flex flex-wrap items-baseline gap-x-3 gap-y-2"
                >
                  {group.items.map((item, j) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 text-body-lg text-foreground"
                    >
                      {projectTechnologies.includes(item) ? (
                        <a
                          href={`/projects?tech=${encodeURIComponent(item)}`}
                          aria-label={`Show projects using ${item}`}
                          className="underline-offset-4 transition-colors duration-(--motion-fast) ease-(--ease-standard) hover:text-accent-strong hover:underline hover:decoration-accent"
                        >
                          {item}
                        </a>
                      ) : (
                        item
                      )}
                      {j < group.items.length - 1 ? (
                        <span aria-hidden="true" className="text-accent-strong">
                          ·
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
        <p className="mt-5 font-mono text-caption text-faint">
          Placeholder toolkit — replace groups and items in src/data/skills.ts.
        </p>
      </Container>
    </section>
  );
}
