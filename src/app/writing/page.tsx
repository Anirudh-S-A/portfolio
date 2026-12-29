import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { formatArticleDate, listAllTags, listArticles } from "@/lib/writing";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  alternates: { canonical: "/writing" },
  title: "Writing — Articles & Notes",
  description:
    "Technical articles and field notes, written in MDX and published from this repository.",
};

export default async function WritingPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const allTags = listAllTags();
  const articles = listArticles().filter((a) => !tag || a.tags.includes(tag));

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="pb-28">
        <Container className="pt-14 lg:pt-20">
          <Reveal>
            <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
              Writing
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-5 max-w-4xl font-display text-display font-medium text-foreground">
              Notes worth <em className="font-light text-accent-strong italic">keeping.</em>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-prose text-body-lg text-muted">
              Technical articles and field notes as MDX files in this repository — no database, no
              CMS, reading time computed at build.{" "}
              <span className="font-mono text-small">[Template]</span> marks demonstration pieces
              that real articles will replace.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <nav aria-label="Filter by tag" className="mt-10 flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-label tracking-[0.14em] text-faint uppercase">
                Tag:
              </span>
              <Link
                href="/writing"
                aria-current={!tag ? "true" : undefined}
                className={cn(
                  "inline-flex h-11 items-center rounded-full border px-4 font-mono text-caption tracking-[0.1em] uppercase transition-colors duration-(--motion-fast)",
                  !tag
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-line-strong bg-surface text-muted hover:text-foreground",
                )}
              >
                All
              </Link>
              {allTags.map((t) => (
                <a
                  key={t}
                  href={`/writing?tag=${encodeURIComponent(t)}`}
                  aria-current={tag === t ? "true" : undefined}
                  className={cn(
                    "inline-flex h-11 items-center rounded-full border px-4 font-mono text-caption tracking-[0.1em] uppercase transition-colors duration-(--motion-fast)",
                    tag === t
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-line-strong bg-surface text-muted hover:text-foreground",
                  )}
                >
                  {t}
                </a>
              ))}
            </nav>
          </Reveal>

          {articles.length > 0 ? (
            <div className="mt-8" role="table" aria-label="Articles">
              <div
                role="row"
                className="hidden grid-cols-[8rem_1fr_auto] gap-6 border-b border-line-strong pb-3 font-mono text-label tracking-[0.14em] text-faint uppercase md:grid"
              >
                <span role="columnheader">Date</span>
                <span role="columnheader">Title</span>
                <span role="columnheader">Read</span>
              </div>
              {articles.map((article, i) => (
                <Reveal key={article.slug} delay={i * 70}>
                  <article
                    role="row"
                    className="group grid gap-2 border-b border-line py-7 transition-colors duration-(--motion-base) hover:bg-surface/70 md:grid-cols-[8rem_1fr_auto] md:items-baseline md:gap-6 md:px-3"
                  >
                    <p role="cell" className="font-mono text-caption whitespace-nowrap text-faint">
                      {formatArticleDate(article.date)}
                    </p>
                    <div role="cell">
                      <h2 className="font-display text-h3 font-medium text-foreground">
                        <a
                          href={`/writing/${article.slug}`}
                          className="underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent-strong hover:underline hover:decoration-accent"
                        >
                          {article.title}
                          <span
                            aria-hidden="true"
                            className="ml-2 inline-block text-accent-strong transition-transform duration-(--motion-fast) group-hover:translate-x-1"
                          >
                            →
                          </span>
                        </a>
                      </h2>
                      <p className="mt-1.5 max-w-prose text-body text-muted">
                        {article.description}
                      </p>
                      <p className="mt-3 flex flex-wrap gap-1.5">
                        {article.tags.map((t) => (
                          <Badge key={t} variant="outline">
                            {t}
                          </Badge>
                        ))}
                      </p>
                    </div>
                    <p
                      role="cell"
                      className="font-mono text-caption text-faint md:justify-self-end"
                    >
                      {article.readingTimeMinutes} min
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-lg border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
              <h2 className="font-display text-h3 font-medium">No articles with that tag yet.</h2>
              <p className="mx-auto mt-2 max-w-prose text-body text-muted">
                Try another tag, or browse the full index.
              </p>
              <p className="mt-6">
                <Link
                  href="/writing"
                  className="font-medium text-accent-strong underline underline-offset-4 hover:decoration-accent"
                >
                  View all articles
                </Link>
              </p>
            </div>
          )}
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
