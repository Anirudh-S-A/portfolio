import { cn } from "@/lib/cn";

/** Inline text link: accent-strong, offset underline that lifts on hover. */
export function TextLink({
  className,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "font-medium text-accent-strong underline decoration-accent/40 underline-offset-4",
        "transition-[color,text-decoration-color] duration-(--motion-fast) ease-(--ease-standard)",
        "hover:text-accent hover:decoration-accent",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

/**
 * Editorial arrow link for calls-to-action rows. The arrow nudges on hover.
 * External links open safely; their accessible name should say where they go.
 */
export function ArrowLink({
  className,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "group inline-flex items-center gap-2 font-mono text-label tracking-[0.14em] text-foreground uppercase",
        className,
      )}
      {...props}
    >
      <span className="underline decoration-line-strong underline-offset-[6px] transition-colors duration-(--motion-fast) ease-(--ease-standard) group-hover:decoration-accent">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="text-accent-strong transition-transform duration-(--motion-fast) ease-(--ease-standard) group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}
