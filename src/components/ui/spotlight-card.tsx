"use client";

import { useRef } from "react";
import { usePointerFine } from "@/hooks/use-pointer-fine";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/cn";

/**
 * Cursor-following highlight (Phase 10). Sets --mx/--my CSS vars on the
 * wrapper; the overlay paints a soft accent radial at the pointer.
 * Desktop fine-pointer only and static (invisible) otherwise. The overlay
 * never intercepts events and the content underneath is untouched.
 */
export function SpotlightCard({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const pointerFine = usePointerFine();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = pointerFine && !reducedMotion;

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!enabled || !el || event.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty(
      "--mx",
      `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`,
    );
    el.style.setProperty(
      "--my",
      `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`,
    );
  };

  return (
    <div
      ref={ref}
      className={cn("group/spotlight relative h-full", className)}
      onPointerMove={enabled ? onPointerMove : undefined}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-(--motion-base) ease-(--ease-standard) group-hover/spotlight:opacity-100"
        style={{
          background:
            "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), var(--accent-subtle), transparent 65%)",
        }}
      />
      {children}
    </div>
  );
}
