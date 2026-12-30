import { Container } from "@/components/ui/container";
import { GhostWord } from "@/components/ui/ghost-word";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StaggerGroup, StaggerItem } from "@/components/ui/stagger";
import { projectTechnologies } from "@/data/projects";
import { skills } from "@/data/skills";
import { cn } from "@/lib/cn";

/**
 * Technical skills (reference-site sticky stack, Phase 10–13 pass):
 * each group is a large panel that sticks near the top as the next one
 * scrolls over it (desktop); on mobile they stack statically.
 * Proficiency bars remain deliberately absent.
 */
export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-surface-sunken/45 py-20 lg:py-28"
    >
      <GhostWord factor={0.07}>BENCH</GhostWord>
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Technical skills"
          title={
            <span id="skills-heading">
              The bench, <em className="font-light text-accent-strong italic">itemised.</em>
            </span>
          }
          description="Grouped by what each tool is for, stacked so the current layer stays in hand while the next arrives. No proficiency bars — they expire fast and say little."
        />

        <StaggerGroup>
          <div className="relative mt-12 flex flex-col gap-5" role="list" aria-label="Skill groups">
            {skills.map((group, i) => (
              <StaggerItem
                key={group.title}
                index={i}
                role="listitem"
                variant="fade-up"
                className="lg:sticky"
                style={{ top: `calc(6rem + ${i * 14}px)` }}
              >
                <SpotlightCard className="rounded-lg border border-line bg-surface shadow-raised">
                  <div className="grid gap-5 p-6 sm:p-7 lg:grid-cols-[16rem_1fr] lg:gap-10 lg:p-8">
                    <div>
                      <h3 className="flex items-baseline gap-3 font-display text-h3 font-medium text-foreground">
                        <span
                          aria-hidden="true"
                          className="font-mono text-caption text-accent-strong"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {group.title}
                      </h3>
                      <p className="mt-2 text-small text-muted">{group.note}</p>
                    </div>
                    <ul
                      aria-label={`${group.title} skills`}
                      className="flex flex-wrap items-baseline gap-x-3 gap-y-3"
                    >
                      {group.items.map((item, j) => (
                        <li
                          key={item}
                          className={cn(
                            "flex items-baseline gap-3 text-foreground",
                            i === 0 ? "text-h3 font-light" : "text-body-lg",
                          )}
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
                </SpotlightCard>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>

        <p className="mt-8 font-mono text-caption text-faint">
          Placeholder toolkit — replace groups and items in src/data/skills.ts.
        </p>
      </Container>
    </section>
  );
}
