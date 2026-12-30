import Image from "next/image";
import { ParallaxInner } from "@/components/interactions/scroll-scrub";
import type { ProjectMedia, ProjectPattern } from "@/data/projects";
import { cn } from "@/lib/cn";

export const patternStyles: Record<ProjectPattern, React.CSSProperties> = {
  dots: {
    backgroundImage:
      "radial-gradient(circle at 1.5px 1.5px, var(--accent-subtle) 1.5px, transparent 0)",
    backgroundSize: "22px 22px",
  },
  lines: {
    backgroundImage:
      "repeating-linear-gradient(135deg, var(--accent-subtle) 0, var(--accent-subtle) 1px, transparent 1px, transparent 14px)",
  },
  grid: {
    backgroundImage:
      "linear-gradient(var(--accent-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--accent-subtle) 1px, transparent 1px)",
    backgroundSize: "28px 28px",
  },
  rings: {
    backgroundImage:
      "repeating-radial-gradient(circle at 85% 15%, transparent 0 26px, var(--accent-subtle) 26px 27px)",
  },
};

/**
 * Project imagery with graceful fallbacks:
 * - real `src` → next/image (alt required by convention; falls back to caption/label)
 * - no `src`  → labelled abstract pattern tile (clearly a placeholder, never a broken image)
 *
 * `parallax` wraps the interior in a scroll-scrubbed drift (ParallaxInner):
 * the frame stays put in layout while the visual drifts inside it as the
 * element passes through the viewport. Static under reduced-motion.
 */
export function ProjectVisual({
  media,
  label,
  className,
  indexLabel,
  parallax = false,
}: {
  media: ProjectMedia;
  /** e.g. project title — used for alt fallback and the tile caption. */
  label: string;
  className?: string;
  indexLabel?: string;
  parallax?: boolean;
}) {
  const alt = media.alt?.trim() ? media.alt : (media.caption ?? label);

  const image = media.src ? (
    <Image
      src={media.src}
      alt={alt}
      fill
      className="object-cover transition-transform duration-(--motion-slower) ease-(--ease-emphasized) group-hover:scale-[1.05]"
      sizes="(min-width: 1024px) 50vw, 100vw"
    />
  ) : null;

  const patternTile = (
    <>
      {indexLabel ? (
        <span
          aria-hidden="true"
          className="absolute top-4 left-5 font-mono text-caption tracking-[0.14em] text-faint transition-transform duration-(--motion-base) ease-(--ease-standard) group-hover:translate-x-1"
        >
          {indexLabel}
        </span>
      ) : null}
      <span className="relative mt-auto p-5 font-mono text-caption text-muted transition-transform duration-(--motion-base) ease-(--ease-standard) group-hover:translate-x-1">
        {media.caption ?? `Visual placeholder — ${label}`}
      </span>
    </>
  );

  if (parallax) {
    return (
      <ParallaxInner
        className={cn(
          "rounded-lg border border-line bg-surface shadow-raised",
          media.src ? "" : "",
          className,
        )}
      >
        {media.src ? (
          <div className="relative h-full w-full">{image}</div>
        ) : (
          <div
            role="img"
            aria-label={alt}
            style={patternStyles[media.pattern ?? "dots"]}
            className="relative flex h-full w-full overflow-hidden bg-surface transition-transform duration-(--motion-slower) ease-(--ease-emphasized) group-hover:scale-[1.05]"
          >
            {patternTile}
          </div>
        )}
      </ParallaxInner>
    );
  }

  if (media.src) {
    return <div className={cn("relative overflow-hidden", className)}>{image}</div>;
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative flex overflow-hidden rounded-lg border border-line bg-surface",
        className,
      )}
    >
      <div
        aria-hidden="true"
        style={patternStyles[media.pattern ?? "dots"]}
        className="absolute inset-0 transition-transform duration-(--motion-slower) ease-(--ease-emphasized) group-hover:scale-105"
      />
      {patternTile}
    </div>
  );
}
