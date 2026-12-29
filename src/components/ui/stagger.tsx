import { staggerDelay } from "@/lib/motion";
import { Reveal, type RevealVariant } from "./reveal";

/**
 * StaggerGroup / StaggerItem (Phase 9).
 * The group renders with `display: contents`, so items participate in the
 * parent's grid/flex layout directly. Each item is a Reveal whose delay
 * comes from `staggerDelay(index)` (80ms step, 480ms cap) — replacing
 * hand-passed `delay={i * 90}` arithmetic at call sites over time.
 */
export function StaggerGroup({
  className,
  children,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={className} style={{ display: "contents", ...style }} {...props}>
      {children}
    </div>
  );
}

export function StaggerItem({
  index,
  variant = "fade-up",
  step,
  cap,
  className,
  children,
  ...props
}: {
  index: number;
  variant?: RevealVariant;
  /** Override the shared 80ms step / 480ms cap when a sequence needs it. */
  step?: number;
  cap?: number;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Reveal
      variant={variant}
      delay={staggerDelay(index, step, cap)}
      className={className}
      {...props}
    >
      {children}
    </Reveal>
  );
}
