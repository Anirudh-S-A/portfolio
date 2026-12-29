"use client";

import { useEffect, useRef } from "react";
import { usePointerFine } from "@/hooks/use-pointer-fine";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Cursor-following ambient glow (Phase 13 garnish, droppable).
 * Desktop fine-pointer + ≥1024px viewport only; rAF-lerped so it trails
 * smoothly; stops when settled. Never intercepts events. Renders nothing
 * on touch, small screens, or reduced-motion.
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const pointerFine = usePointerFine();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!pointerFine || reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let x = targetX;
    let y = targetY;
    let raf = 0;
    let running = false;

    const tick = () => {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      el.style.transform = `translate3d(${x - 240}px, ${y - 240}px, 0)`;
      if (Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    el.style.transform = `translate3d(${x - 240}px, ${y - 240}px, 0)`;
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [pointerFine, reducedMotion]);

  if (!pointerFine || reducedMotion) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[1] hidden h-[480px] w-[480px] rounded-full lg:block"
      style={{
        background: "radial-gradient(circle, var(--accent-subtle) 0%, transparent 62%)",
        opacity: 0.55,
      }}
    />
  );
}
