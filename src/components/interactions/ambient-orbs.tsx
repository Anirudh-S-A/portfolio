"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Ambient depth layer: two large blurred accent glows fixed behind the
 * page content, drifting at different rates as you scroll (transform-only,
 * rAF-throttled direct style writes). Static under reduced-motion.
 * Sits at -z behind everything; sections with opaque surfaces cover it.
 */
export function AmbientOrbs() {
  const orbA = useRef<HTMLDivElement>(null);
  const orbB = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      if (orbA.current)
        orbA.current.style.transform = `translate3d(0, ${(y * 0.06).toFixed(1)}px, 0)`;
      if (orbB.current)
        orbB.current.style.transform = `translate3d(0, ${(-y * 0.045).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        ref={orbA}
        className="absolute top-[8%] -left-48 h-[34rem] w-[34rem] rounded-full bg-accent/[0.07] blur-3xl will-change-transform"
      />
      <div
        ref={orbB}
        className="absolute right-[-12rem] bottom-[6%] h-[30rem] w-[30rem] rounded-full bg-accent-subtle blur-3xl will-change-transform"
      />
    </div>
  );
}
