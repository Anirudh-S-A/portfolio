import { Parallax } from "@/components/interactions/parallax";
import { cn } from "@/lib/cn";

/**
 * Oversized outlined section word drifting horizontally as the section
 * scrolls through the viewport (scroll-scrubbed). Pure decoration —
 * aria-hidden, behind content, never interactive.
 */
export function GhostWord({
  children,
  className,
  factor = 0.1,
}: {
  children: string;
  className?: string;
  factor?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-20 overflow-x-clip select-none",
        className,
      )}
    >
      <Parallax axis="x" factor={factor}>
        <span
          className="block text-right font-display text-[clamp(5.5rem,13vw,12rem)] leading-[0.8] font-light whitespace-nowrap text-transparent italic"
          style={{ WebkitTextStroke: "1.5px var(--line)", opacity: 0.16 }}
        >
          {children}
        </span>
      </Parallax>
    </div>
  );
}
