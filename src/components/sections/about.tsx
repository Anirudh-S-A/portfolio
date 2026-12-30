import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { StaggerGroup, StaggerItem } from "@/components/ui/stagger";
import { profile } from "@/data/profile";

/**
 * About — the visual pivot of the page: an inverted ink panel (token
 * inversion, flips correctly in both themes) with a warm gradient sheen.
 * Left: framed portrait collage (offset accent frame, hover zoom/straighten,
 * coordinates caption). Right: heading, two-column text, and principles
 * that stagger in with accent rules that draw on hover.
 * Motion: photo clip-reveal, content staggers on scroll into view;
 * reduced-motion renders everything at rest.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <Reveal variant="scale">
          <div
            className="relative overflow-hidden rounded-xl text-background shadow-overlay"
            style={{
              background:
                "linear-gradient(135deg, var(--foreground) 55%, color-mix(in srgb, var(--foreground) 86%, var(--accent) 14%))",
            }}
          >
            {/* Soft accent glow breathing in the corner (static gradient, no animation loop). */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
            />
            <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:gap-14 lg:p-16">
              <div className="lg:col-span-4">
                <p className="flex items-center gap-3 font-mono text-label tracking-[0.14em] uppercase opacity-70">
                  <span className="text-accent-inverted">05</span> About
                  <span aria-hidden="true" className="h-px w-10 bg-background/30" />
                </p>

                <Reveal variant="clip" delay={120} className="mt-8 max-w-[280px]">
                  <figure className="group relative rotate-2 transition-transform duration-(--motion-slow) ease-(--ease-emphasized) hover:rotate-0">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg border border-accent-inverted/60 transition-transform duration-(--motion-slow) ease-(--ease-emphasized) group-hover:translate-x-1.5 group-hover:translate-y-1.5"
                    />
                    <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-background/25 shadow-overlay">
                      <Image
                        src={profile.photo}
                        alt={profile.photoAlt}
                        fill
                        loading="eager"
                        sizes="(min-width: 1024px) 280px, 60vw"
                        className="object-cover transition-transform duration-(--motion-slower) ease-(--ease-emphasized) group-hover:scale-[1.06]"
                        style={{ objectPosition: "72% 38%" }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent"
                      />
                      <figcaption className="absolute bottom-3.5 left-4 font-mono text-caption text-white">
                        {profile.location}
                      </figcaption>
                    </div>
                  </figure>
                </Reveal>

                <Reveal delay={220}>
                  <p className="mt-6 font-display text-h3 font-medium">{profile.name}</p>
                  <p className="mt-1 text-body opacity-70">{profile.role}</p>
                  <p className="mt-4 font-mono text-caption tracking-[0.14em] uppercase opacity-50">
                    [Lat] / [Lon] — Grid ref 05
                  </p>
                </Reveal>
              </div>

              <div className="lg:col-span-8">
                <Reveal delay={100}>
                  <h2 id="about-heading" className="font-display text-h1 font-medium">
                    Behind the index,{" "}
                    <em className="font-light text-accent-inverted italic">a person.</em>
                  </h2>
                </Reveal>

                <StaggerGroup>
                  <div className="mt-7 grid max-w-none gap-5 text-body-lg opacity-85 sm:grid-cols-2">
                    {profile.about.paragraphs.map((paragraph, i) => (
                      <StaggerItem key={i} index={i}>
                        <p>{paragraph}</p>
                      </StaggerItem>
                    ))}
                  </div>
                </StaggerGroup>

                <StaggerGroup>
                  <div role="list" className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-3">
                    {profile.about.principles.map((principle, i) => (
                      <StaggerItem
                        key={principle.title}
                        index={i + 2}
                        variant="scale"
                        role="listitem"
                      >
                        <div className="group relative border-t border-background/25 pt-5">
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-px h-px origin-left scale-x-0 bg-accent-inverted transition-transform duration-(--motion-slow) ease-(--ease-emphasized) group-hover:scale-x-100"
                          />
                          <p
                            aria-hidden="true"
                            className="font-mono text-caption text-accent-inverted"
                          >
                            {String(i + 1).padStart(2, "0")}
                          </p>
                          <h3 className="mt-2 font-display text-body-lg font-medium transition-transform duration-(--motion-base) ease-(--ease-standard) group-hover:-translate-y-0.5">
                            {principle.title}
                          </h3>
                          <p className="mt-2 text-small leading-relaxed opacity-75">
                            {principle.description}
                          </p>
                        </div>
                      </StaggerItem>
                    ))}
                  </div>
                </StaggerGroup>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
