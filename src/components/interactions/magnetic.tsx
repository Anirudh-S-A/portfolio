"use client";

import { useRef } from "react";
import { usePointerFine } from "@/hooks/use-pointer-fine";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Magnetic hover wrapper (Phase 13 garnish — use sparingly, never on
 * precision-critical controls). Desktop fine-pointer only; the element
 * drifts a fraction of the pointer offset and springs back on leave.
 * Reduced-motion/touch: renders children untouched.
 */
export function Magnetic({
  strength = 0.3,
  children,
}: {
  strength?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pointerFine = usePointerFine();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = pointerFine && !reducedMotion;

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!enabled || !el || event.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transition = "transform 160ms ease-out";
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 480ms cubic-bezier(0.34, 1.56, 0.64, 1)";
    el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      className="inline-block"
      onPointerMove={enabled ? onPointerMove : undefined}
      onPointerLeave={enabled ? onPointerLeave : undefined}
    >
      {children}
    </div>
  );
}
