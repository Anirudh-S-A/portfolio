"use client";

import { useEffect, useRef, useState } from "react";
import { useActiveSection } from "@/hooks/use-active-section";
import { usePointerFine } from "@/hooks/use-pointer-fine";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/cn";

const NAV_SECTION_IDS = navigation.map((item) => item.sectionId);

type DockIconProps = React.SVGProps<SVGSVGElement>;

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const icons: Record<string, (props: DockIconProps) => React.ReactNode> = {
  introduction: (p) => (
    <svg {...iconProps} {...p}>
      <path d="m3 10.5 9-7.5 9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </svg>
  ),
  projects: (p) => (
    <svg {...iconProps} {...p}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </svg>
  ),
  skills: (p) => (
    <svg {...iconProps} {...p}>
      <path d="M4 7h9M19 7h1M4 17h3M13 17h7" />
      <circle cx="16" cy="7" r="2.4" />
      <circle cx="10" cy="17" r="2.4" />
    </svg>
  ),
  experience: (p) => (
    <svg {...iconProps} {...p}>
      <circle cx="6" cy="19" r="2.4" />
      <circle cx="18" cy="5" r="2.4" />
      <path d="M8.4 19H14a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8" />
    </svg>
  ),
  about: (p) => (
    <svg {...iconProps} {...p}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
    </svg>
  ),
  learning: (p) => (
    <svg {...iconProps} {...p}>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" />
      <path d="M4 19a2 2 0 0 1 2-2h13" />
    </svg>
  ),
  writing: (p) => (
    <svg {...iconProps} {...p}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  ),
  contact: (p) => (
    <svg {...iconProps} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7.5 9 6 9-6" />
    </svg>
  ),
};

/**
 * Bottom floating dock (primary navigation): macOS-style magnification
 * near the cursor (desktop fine-pointer only, springs back on leave),
 * a sliding active pill, and expanding labels on the active item.
 * On mobile it is a thumb-friendly icon bar where the active item
 * expands its label. Reduced-motion: no magnification, instant states.
 */
export function BottomDock() {
  const activeId = useActiveSection(NAV_SECTION_IDS);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const dockRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const iconRefs = useRef<Map<string, HTMLSpanElement>>(new Map());
  const pointerFine = usePointerFine();
  const reducedMotion = usePrefersReducedMotion();

  /* Active section: deterministic scrollspy (see useActiveSection) — IO
     entry batching during animated scrolls let stale sections win. */

  /* Dock magnification: scale the ICON inside each item by cursor proximity.
     Transforms live on the icon span only — anchor hit areas never change
     size or stacking, so a magnified neighbor can never steal a click.
     Centres are measured from anchor layout boxes (unaffected by transforms)
     and re-measured after active-item label expansion settles. */
  useEffect(() => {
    if (!pointerFine || reducedMotion) return;
    const dock = dockRef.current;
    if (!dock) return;
    const items = itemRefs.current;
    const icons = iconRefs.current;

    let centres: Array<{ icon: HTMLSpanElement | undefined; centre: number }> = [];
    const measure = () => {
      icons.forEach((el) => (el.style.transform = ""));
      centres = Array.from(items.entries()).map(([id, el]) => {
        const rect = el.getBoundingClientRect();
        return { icon: icons.get(id), centre: rect.left + rect.width / 2 };
      });
    };
    measure();
    // Active label expansion animates layout over ~260ms — re-measure after it settles.
    const settle = window.setTimeout(measure, 320);

    const apply = (clientX: number | null) => {
      centres.forEach(({ icon, centre }) => {
        if (!icon) return;
        if (clientX === null) {
          icon.style.transform = "";
          return;
        }
        const distance = Math.abs(clientX - centre);
        const scale = 1 + Math.max(0, 1 - distance / 100) * 0.3;
        icon.style.transform = `translateY(${(-(scale - 1) * 20).toFixed(1)}px) scale(${scale.toFixed(3)})`;
      });
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      apply(event.clientX);
    };
    const onLeave = () => apply(null);
    dock.addEventListener("pointermove", onMove);
    dock.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(settle);
      dock.removeEventListener("pointermove", onMove);
      dock.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", measure);
      icons.forEach((el) => (el.style.transform = ""));
    };
  }, [pointerFine, reducedMotion, activeId]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 sm:bottom-4">
      <nav
        ref={dockRef}
        aria-label="Sections"
        className="pointer-events-auto flex max-w-[calc(100vw-1.5rem)] items-center gap-0.5 overflow-visible rounded-full border border-line bg-surface/90 p-1.5 shadow-overlay backdrop-blur-xl sm:gap-1"
        onMouseLeave={() => setHoveredId(null)}
      >
        {navigation.map((item) => {
          const isActive = activeId === item.sectionId;
          const isHovered = hoveredId === item.sectionId;
          const Icon = icons[item.sectionId];
          return (
            <a
              key={item.sectionId}
              ref={(el) => {
                if (el) itemRefs.current.set(item.sectionId, el);
                else itemRefs.current.delete(item.sectionId);
              }}
              href={item.href}
              aria-current={isActive ? "true" : undefined}
              aria-label={item.label}
              onMouseEnter={() => setHoveredId(item.sectionId)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(item.sectionId)}
              onBlur={() => setHoveredId(null)}
              className={cn(
                "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-[background-color,color] duration-(--motion-base) ease-(--ease-standard) sm:h-12 sm:w-12",
                isActive
                  ? "bg-foreground text-background shadow-raised sm:w-auto sm:px-4"
                  : isHovered
                    ? "bg-surface-sunken text-foreground"
                    : "text-muted hover:text-foreground",
              )}
            >
              <span
                ref={(el) => {
                  if (el) iconRefs.current.set(item.sectionId, el);
                  else iconRefs.current.delete(item.sectionId);
                }}
                className="flex shrink-0 will-change-transform"
              >
                {Icon ? <Icon /> : null}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "hidden overflow-hidden font-mono text-label tracking-[0.12em] whitespace-nowrap uppercase transition-[max-width,opacity,margin] duration-(--motion-base) ease-(--ease-standard) sm:block",
                  isActive ? "ml-2 max-w-24 opacity-100" : "ml-0 max-w-0 opacity-0",
                )}
              >
                {item.label}
              </span>
              <span className="sr-only">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
