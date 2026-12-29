import Image from "next/image";
import { Parallax } from "@/components/interactions/parallax";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/profile";

/**
 * About — the visual pivot of the page: an inverted ink panel (token
 * inversion, so it flips correctly in both themes) carrying the long
 * introduction and three working principles.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-xl bg-foreground text-background shadow-overlay">
            {/* Oversized outlined monogram watermark, drifting on scroll (Phase 11). */}
            <Parallax factor={0.05}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-24 font-display text-[15rem] leading-none font-semibold text-transparent italic select-none"
                style={{ WebkitTextStroke: "1.5px var(--background)", opacity: 0.1 }}
              >
                {profile.initials}
              </span>
            </Parallax>
            <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:gap-10 lg:p-16">
              <div className="lg:col-span-4">
                <p className="flex items-center gap-3 font-mono text-label tracking-[0.14em] uppercase opacity-70">
                  <span className="text-accent-inverted">05</span> About
                  <span aria-hidden="true" className="h-px w-10 bg-background/30" />
                </p>
                <Image
                  src={profile.photo}
                  alt={profile.photoAlt}
                  width={440}
                  height={550}
                  loading="eager"
                  sizes="(min-width: 1024px) 220px, 60vw"
                  className="mt-8 aspect-[4/5] w-44 rounded-lg border border-background/20 object-cover shadow-overlay sm:w-52"
                  style={{ objectPosition: "72% 38%" }}
                />
                <p className="mt-4 font-display text-h3 font-medium">{profile.name}</p>
                <p className="mt-1 text-body opacity-70">{profile.role}</p>
              </div>

              <div className="lg:col-span-8">
                <h2 id="about-heading" className="font-display text-h1 font-medium">
                  Behind the index,{" "}
                  <em className="font-light text-accent-inverted italic">a person.</em>
                </h2>
                <div className="mt-7 grid max-w-none gap-5 text-body-lg opacity-85 sm:grid-cols-2">
                  {profile.about.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <ol className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-3">
                  {profile.about.principles.map((principle, i) => (
                    <li key={principle.title} className="border-t border-background/25 pt-5">
                      <p aria-hidden="true" className="font-mono text-caption text-accent-inverted">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 font-display text-body-lg font-medium">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-small leading-relaxed opacity-75">
                        {principle.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
