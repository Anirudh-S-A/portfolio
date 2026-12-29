"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CommandPaletteTrigger } from "@/components/interactions/command-palette";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Container } from "@/components/ui/container";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

/**
 * Site header — slim editorial bar (redesigned after review):
 * - Transparent at the top; gains a blurred surface + hairline border
 *   and a scroll-progress fill along its bottom edge once scrolling.
 * - Nav links are plain mono labels with superscript index numbers and
 *   an animated underline (grow on hover/focus, accent when active).
 * - A live "current section" readout (e.g. "02 — Projects") updates as
 *   you scroll, animated on change.
 * - Icon-only search (⌘K) and theme controls; mobile menu button morphs
 *   its two bars into an ×.
 */
export function SiteHeader() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const progressRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  /* Active section tracking */
  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.sectionId))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Scroll: progress fill + bar surface */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
        setScrolled(doc.scrollTop > 8);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Mobile menu: Escape closes and restores focus */
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const activeIndex = navigation.findIndex((item) => item.sectionId === activeId);
  const readout =
    activeIndex >= 0
      ? `${String(activeIndex + 1).padStart(2, "0")} — ${navigation[activeIndex]?.label}`
      : "00 — Top";

  const linkClasses = (sectionId: string) =>
    cn(
      "group relative flex h-11 items-baseline gap-1.5 px-2 font-mono text-label tracking-[0.14em] whitespace-nowrap uppercase transition-colors duration-(--motion-fast) ease-(--ease-standard)",
      activeId === sectionId ? "text-foreground" : "text-muted hover:text-foreground",
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-(--motion-base) ease-(--ease-standard)",
        scrolled || menuOpen
          ? "border-b border-line bg-background/85 shadow-[0_12px_32px_-16px_rgb(23_21_18/0.18)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${profile.name} — home`}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground font-display text-small font-semibold text-background transition-[background-color,color,transform] duration-(--motion-base) ease-(--ease-spring-soft) group-hover:rotate-[360deg] group-hover:bg-accent group-hover:text-accent-foreground group-active:scale-90"
          >
            {profile.initials}
          </span>
          <span className="hidden items-baseline gap-2 whitespace-nowrap sm:flex">
            <span className="font-display text-body-lg leading-none font-medium tracking-tight">
              {profile.name}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-(--motion-fast) group-hover:scale-150"
            />
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Sections" className="hidden items-center gap-1 xl:flex">
          {navigation.map((item, index) => {
            const isActive = activeId === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                className={linkClasses(item.sectionId)}
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-[0.5625rem] tracking-normal transition-[opacity,transform,color] duration-(--motion-fast) ease-(--ease-standard)",
                    isActive
                      ? "translate-y-0 text-accent-strong opacity-100"
                      : "-translate-y-0.5 text-faint opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-2 -bottom-0.5 left-2 h-[2px] origin-left rounded-full transition-transform duration-(--motion-base) ease-(--ease-standard)",
                    isActive
                      ? "scale-x-100 bg-accent"
                      : "scale-x-0 bg-line-strong group-hover:scale-x-100",
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Right cluster: live section readout + actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <p aria-hidden="true" className="mr-1 hidden h-6 items-center lg:flex">
            <span
              key={readout}
              className="animate-enter font-mono text-caption tracking-[0.18em] whitespace-nowrap text-faint uppercase tabular-nums"
            >
              {readout}
            </span>
          </p>
          <span aria-hidden="true" className="hidden h-6 w-px bg-line lg:block" />
          <CommandPaletteTrigger />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className="group inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full transition-colors duration-(--motion-fast) ease-(--ease-standard) hover:bg-surface-sunken active:scale-95 xl:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              aria-hidden="true"
              className={cn(
                "block h-[2px] w-5 bg-foreground transition-transform duration-(--motion-base) ease-(--ease-spring-soft)",
                menuOpen && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "block h-[2px] w-5 bg-foreground transition-transform duration-(--motion-base) ease-(--ease-spring-soft)",
                menuOpen && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </Container>

      {/* Scroll progress along the bar's bottom edge */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent"
      />

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Sections (mobile)"
          className="animate-enter border-t border-line bg-background/95 backdrop-blur-md xl:hidden"
        >
          <Container className="flex flex-col py-3">
            {navigation.map((item, index) => (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={activeId === item.sectionId ? "true" : undefined}
                className={cn(
                  "animate-enter flex min-h-11 items-baseline gap-4 border-b border-line/60 py-2 last:border-b-0",
                  activeId === item.sectionId ? "text-accent-strong" : "text-foreground",
                )}
                style={{ animationDelay: `${index * 45}ms` }}
              >
                <span aria-hidden="true" className="font-mono text-caption text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-h3 font-medium">{item.label}</span>
                {activeId === item.sectionId ? (
                  <span aria-hidden="true" className="ml-auto h-2 w-2 rounded-full bg-accent" />
                ) : null}
              </a>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
