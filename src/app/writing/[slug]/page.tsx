import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { ArrowLink } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { articleLoaders } from "@/content/writing";
import { profile } from "@/data/profile";
import { absoluteUrl } from "@/lib/site";
import { formatArticleDate, getArticleMeta, getRelatedArticles, listArticles } from "@/lib/writing";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return listArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const meta = getArticleMeta(slug);
  if (!meta) return { title: "Article not found" };
  return {
    title: `${meta.title} — Writing`,
    description: meta.description,
    alternates: { canonical: `/writing/${meta.slug}` },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "article",
      url: `/writing/${meta.slug}`,
      publishedTime: meta.date || undefined,
      tags: meta.tags,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const meta = getArticleMeta(slug);
  const loader = articleLoaders[slug];
  if (!meta || !loader) notFound();

  const { default: ArticleContent } = await loader();
  const related = getRelatedArticles(meta);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: meta.title,
          description: meta.description,
          datePublished: meta.date || undefined,
          url: absoluteUrl(`/writing/${meta.slug}`),
          author: { "@type": "Person", name: profile.name, url: absoluteUrl("/") },
          keywords: meta.tags.join(", ") || undefined,
        }}
      />
      <SiteHeader />
      <main id="main-content" className="pb-28">
        <article>
          <Container className="max-w-4xl pt-12 lg:pt-16">
            <Reveal>
              <ArrowLink href="/writing">All writing</ArrowLink>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-8 flex flex-wrap items-center gap-3 font-mono text-caption tracking-[0.14em] text-faint uppercase">
                <span>{formatArticleDate(meta.date)}</span>
                <span aria-hidden="true">·</span>
                <span>{meta.readingTimeMinutes} min read</span>
                {meta.title.startsWith("[Template]") ? (
                  <Badge variant="accent">Template article</Badge>
                ) : null}
              </p>
            </Reveal>
            <Reveal delay={160}>
              <h1 className="mt-5 font-display text-display font-medium text-foreground">
                {meta.title}
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 max-w-prose text-body-lg text-muted">{meta.description}</p>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-7 flex flex-wrap gap-2" aria-label="Tags">
                {meta.tags.map((t) => (
                  <li key={t} className="list-none">
                    <a
                      href={`/writing?tag=${encodeURIComponent(t)}`}
                      aria-label={`Articles tagged ${t}`}
                      className="inline-flex items-center rounded-full border border-line-strong px-3 py-1 font-mono text-label font-medium tracking-[0.14em] text-muted uppercase transition-[background-color,color,border-color] duration-(--motion-fast) hover:border-accent hover:bg-accent-subtle hover:text-accent-strong"
                    >
                      {t}
                    </a>
                  </li>
                ))}
              </p>
            </Reveal>
          </Container>

          <Container className="max-w-4xl pt-4">
            <Reveal delay={120}>
              <ArticleContent />
            </Reveal>
          </Container>
        </article>

        {related.length > 0 ? (
          <section aria-labelledby="related-writing-heading" className="pt-16">
            <Container className="max-w-4xl">
              <h2
                id="related-writing-heading"
                className="font-display text-h2 font-medium text-foreground"
              >
                Related <em className="font-light text-accent-strong italic">writing.</em>
              </h2>
              <ul className="mt-8 flex flex-col">
                {related.map((article) => (
                  <li key={article.slug} className="border-t border-line py-6 first:border-t-0">
                    <p className="font-mono text-caption text-faint">
                      {formatArticleDate(article.date)} · {article.readingTimeMinutes} min
                    </p>
                    <h3 className="mt-2 font-display text-h3 font-medium">
                      <a
                        href={`/writing/${article.slug}`}
                        className="underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent-strong hover:underline hover:decoration-accent"
                      >
                        {article.title} <span aria-hidden="true">→</span>
                      </a>
                    </h3>
                    <p className="mt-1.5 max-w-prose text-body text-muted">{article.description}</p>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
