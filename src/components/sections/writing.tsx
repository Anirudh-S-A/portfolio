import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GhostWord } from "@/components/ui/ghost-word";
import { ArrowLink } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatArticleDate, listArticles } from "@/lib/writing";

/**
 * Writing highlights — the top of the MDX article index
 * (src/content/writing/), as a bibliographic table. Full index with
 * tag filtering lives at /writing.
 */
export function Writing() {
  const articles = listArticles().slice(0, 3);

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-surface-sunken/45 py-20 lg:py-28"
    >
      <GhostWord factor={0.07}>NOTES</GhostWord>
      <Container>
        <SectionHeading
          index="07"
          eyebrow="Writing highlights"
          title={
            <span id="writing-heading">
              Notes worth <em className="font-light text-accent-strong italic">keeping.</em>
            </span>
          }
          description="Technical articles published from this repository as MDX — latest three below, the full tagged index lives on the writing page."
        />

        {articles.length > 0 ? (
          <div className="mt-12" role="table" aria-label="Writing highlights">
            <div
              role="row"
              className="hidden grid-cols-[8rem_1fr_auto] gap-6 border-b border-line-strong pb-3 font-mono text-label tracking-[0.14em] text-faint uppercase md:grid"
            >
              <span role="columnheader">Date</span>
              <span role="columnheader">Title</span>
              <span role="columnheader">Read</span>
            </div>

            {articles.map((entry, i) => (
              <Reveal key={entry.slug} delay={i * 80}>
                <article
                  role="row"
                  className="group grid gap-2 border-b border-line py-7 transition-colors duration-(--motion-base) ease-(--ease-standard) hover:bg-surface/70 md:grid-cols-[8rem_1fr_auto] md:items-baseline md:gap-6 md:px-3"
                >
                  <p role="cell" className="font-mono text-caption whitespace-nowrap text-faint">
                    {formatArticleDate(entry.date)}
                  </p>
                  <div role="cell">
                    <h3 className="font-display text-h3 font-medium text-foreground">
                      <a
                        href={`/writing/${entry.slug}`}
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
                    </h3>
                    <p className="mt-1.5 max-w-prose text-body text-muted">{entry.description}</p>
                  </div>
                  <p role="cell" className="flex items-center gap-3 md:justify-self-end">
                    <Badge variant="outline">{entry.readingTimeMinutes} min</Badge>
                    {entry.tags[0] ? <Badge>{entry.tags[0]}</Badge> : null}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded-lg border border-dashed border-line-strong bg-surface px-6 py-12 text-center text-body text-muted">
            No articles published yet — add an MDX file to{" "}
            <code className="font-mono text-small">src/content/writing/</code> and it appears here.
          </p>
        )}

        <div className="mt-8">
          <ArrowLink href="/writing">Open the writing index</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
