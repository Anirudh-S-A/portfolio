import { ScrollRule } from "@/components/interactions/scroll-scrub";
import { cn } from "@/lib/cn";

/**
 * Numbered editorial section heading: mono index + eyebrow on a hairline,
 * large Fraunces title. `title` may include an italic accent word.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <div className="flex items-center gap-4" aria-hidden="false">
        {index ? (
          <span className="font-mono text-label tracking-[0.14em] text-accent-strong">{index}</span>
        ) : null}
        <p className="font-mono text-label tracking-[0.14em] text-muted uppercase">{eyebrow}</p>
        <ScrollRule />
      </div>
      <h2 className="max-w-3xl font-display text-h1 font-medium text-foreground">{title}</h2>
      {description ? <p className="max-w-prose text-body-lg text-muted">{description}</p> : null}
    </div>
  );
}
