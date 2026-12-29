import { Container } from "@/components/ui/container";
import { GhostWord } from "@/components/ui/ghost-word";
import { SectionHeading } from "@/components/ui/section-heading";
import { ExperienceTimeline } from "./experience-timeline";

/**
 * Experience (Phase 11) — scroll-progress rail, sticky period labels on
 * desktop, entries activating their rail dot as they enter. Timeline
 * rendering is a client leaf (experience-timeline.tsx); data stays in
 * src/data/experience.ts.
 */
export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-24 overflow-x-clip py-20 lg:py-28"
    >
      <GhostWord factor={0.08}>RECORD</GhostWord>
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
        <ExperienceTimeline />
      </Container>
    </section>
  );
}
