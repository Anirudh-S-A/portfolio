import { cn } from "@/lib/cn";

/**
 * Visual tooltip for icon-only controls (Phase 13). The trigger carries
 * the accessible name (aria-label); this bubble is aria-hidden decoration
 * shown on hover and focus-visible. Wrap the trigger, don't replace it.
 */
export function Tooltip({
  label,
  side = "bottom",
  className,
  children,
}: {
  label: string;
  side?: "top" | "bottom";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span className={cn("group/tooltip relative inline-flex", className)}>
      {children}
      <span
        aria-hidden="true"
        role="presentation"
        className={cn(
          "pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 rounded-md border border-line-strong bg-surface-raised px-2.5 py-1.5 font-mono text-caption whitespace-nowrap text-foreground opacity-0 shadow-raised transition-[opacity,transform] duration-(--motion-fast) ease-(--ease-standard) group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100",
          side === "bottom"
            ? "top-[calc(100%+8px)] translate-y-1 group-hover/tooltip:translate-y-0 group-focus-within/tooltip:translate-y-0"
            : "bottom-[calc(100%+8px)] -translate-y-1 group-hover/tooltip:translate-y-0 group-focus-within/tooltip:translate-y-0",
        )}
      >
        {label}
      </span>
    </span>
  );
}
