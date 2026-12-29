import { cn } from "@/lib/cn";

/**
 * Interactive technology tag: links into the project explorer with that
 * technology pre-filtered. Hover lifts it into the accent colour.
 */
export function TechTagLink({ tech, className }: { tech: string; className?: string }) {
  return (
    <a
      href={`/projects?tech=${encodeURIComponent(tech)}`}
      aria-label={`Show projects using ${tech}`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1",
        "font-mono text-label font-medium tracking-[0.14em] text-muted uppercase",
        "transition-[background-color,color,border-color,transform] duration-(--motion-fast) ease-(--ease-standard)",
        "hover:-translate-y-px hover:border-accent hover:bg-accent-subtle hover:text-accent-strong active:translate-y-0",
        className,
      )}
    >
      {tech}
    </a>
  );
}
