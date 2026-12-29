import type { MDXComponents } from "mdx/types.js";
import { cn } from "@/lib/cn";

/**
 * Token-styled element mapping for MDX articles (writing/[slug]).
 * Keep prose on the design system: Fraunces headings, muted body copy,
 * hairline rules, accent links. Code blocks are syntax-highlighted by
 * rehype-highlight (github-dark theme imported by the article page).
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => (
      <h1 className="mt-12 mb-5 font-display text-h1 font-medium text-foreground" {...props} />
    ),
    h2: (props) => (
      <h2 className="mt-12 mb-4 font-display text-h2 font-medium text-foreground" {...props} />
    ),
    h3: (props) => (
      <h3 className="mt-10 mb-3 font-display text-h3 font-medium text-foreground" {...props} />
    ),
    p: (props) => (
      <p className="my-5 max-w-prose text-body-lg leading-relaxed text-muted" {...props} />
    ),
    a: (props) => (
      <a
        className="font-medium text-accent-strong underline decoration-accent/40 underline-offset-4 transition-colors duration-(--motion-fast) hover:text-accent hover:decoration-accent"
        {...props}
      />
    ),
    ul: (props) => (
      <ul
        className="my-5 list-disc space-y-2 pl-6 text-body-lg text-muted marker:text-accent"
        {...props}
      />
    ),
    ol: (props) => (
      <ol
        className="my-5 list-decimal space-y-2 pl-6 text-body-lg text-muted marker:text-accent-strong"
        {...props}
      />
    ),
    li: (props) => <li className="max-w-prose leading-relaxed" {...props} />,
    blockquote: (props) => (
      <blockquote
        className="my-8 border-l-2 border-accent pl-5 font-display text-h3 font-light text-foreground italic [&>p]:my-0"
        {...props}
      />
    ),
    hr: () => <hr aria-hidden="true" className="my-10 border-t border-line" />,
    code: (props) => (
      <code
        className="rounded bg-surface-sunken px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
        {...props}
      />
    ),
    pre: (props) => (
      <pre
        className="my-6 overflow-x-auto rounded-lg border border-line-strong bg-[#0d1117] p-5 font-mono text-small [&_code]:bg-transparent [&_code]:p-0"
        {...props}
      />
    ),
    table: (props) => (
      <div className="my-6 overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[28rem] text-left" {...props} />
      </div>
    ),
    th: (props) => (
      <th
        className="border-b border-line-strong bg-surface px-4 py-3 font-mono text-label tracking-[0.14em] text-muted uppercase"
        {...props}
      />
    ),
    td: (props) => (
      <td className="border-b border-line px-4 py-3 text-body text-muted" {...props} />
    ),
    strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
    img: (props) => (
      // MDX images without width/height: plain img keeps the pipeline simple.
      // eslint-disable-next-line @next/next/no-img-element
      <img className={cn("my-6 rounded-lg border border-line")} alt={props.alt ?? ""} {...props} />
    ),
    ...components,
  };
}
