import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { writing } from "@/data/writing";

/**
 * Writing highlights — a bibliographic index. Date/kind columns on
 * desktop, stacked on mobile. Rows without a URL are index entries,
 * never dead links.
 */
export function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-heading" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          index="07"
          eyebrow="Writing highlights"
          title={
            <span id="writing-heading">
              Notes worth <em className="font-light text-accent-strong italic">keeping.</em>
            </span>
          }
          description="Essays, field notes, and talks — placeholders until real pieces take their place in src/data/writing.ts."
        />

        <div className="mt-12" role="table" aria-label="Writing index">
          <div
            role="row"
            className="hidden grid-cols-[8rem_1fr_auto] gap-6 border-b border-line-strong pb-3 font-mono text-label tracking-[0.14em] text-faint uppercase md:grid"
          >
            <span role="columnheader">Date</span>
            <span role="columnheader">Title</span>
            <span role="columnheader">Kind</span>
          </div>

          {writing.map((entry, i) => (
            <Reveal key={entry.title} delay={i * 80}>
              <article
                role="row"
                className="group grid gap-2 border-b border-line py-7 transition-colors duration-(--motion-base) ease-(--ease-standard) hover:bg-surface/70 md:grid-cols-[8rem_1fr_auto] md:items-baseline md:gap-6 md:px-3"
              >
                <p role="cell" className="font-mono text-caption whitespace-nowrap text-faint">
                  {entry.date}
                </p>
                <div role="cell">
                  <h3 className="font-display text-h3 font-medium text-foreground">
                    {entry.href ? (
                      <a
                        href={entry.href}
                        className="underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent-strong hover:underline hover:decoration-accent"
                      >
                        {entry.title}
                        <span
                          aria-hidden="true"
                          className="ml-2 inline-block text-accent-strong transition-transform duration-(--motion-fast) group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </a>
                    ) : (
                      entry.title
                    )}
                  </h3>
                  <p className="mt-1.5 max-w-prose text-body text-muted">{entry.dek}</p>
                </div>
                <p role="cell" className="md:justify-self-end">
                  <Badge variant="outline">{entry.kind}</Badge>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
