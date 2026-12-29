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
 * Sticky site header: brand, section links with live active highlighting
 * (IntersectionObserver), theme toggle, and a hairline scroll-progress bar.
 * Mobile gets an accessible disclosure menu (aria-expanded, Escape to
 * close, closes on navigation).
 */
export function SiteHeader() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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
      // A section is "current" when it crosses the upper-middle band.
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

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

  const linkClasses = (sectionId: string) =>
    cn(
      "relative flex min-h-11 items-center px-1 font-mono text-label tracking-[0.14em] uppercase transition-colors duration-(--motion-fast) ease-(--ease-standard)",
      activeId === sectionId ? "text-accent-strong" : "text-muted hover:text-foreground",
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-(--motion-base) ease-(--ease-standard)",
        scrolled
          ? "border-line bg-background/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      {/* Reading-progress hairline (decorative). */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent"
      />

      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${profile.name} — home`}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground font-display text-small font-semibold text-background transition-colors duration-(--motion-fast) group-hover:bg-accent group-hover:text-accent-foreground"
          >
            {profile.initials}
          </span>
          <span className="hidden font-display text-body-lg font-medium tracking-tight xs:block">
            {profile.name}
          </span>
        </Link>

        <nav aria-label="Sections" className="hidden items-center gap-5 xl:flex">
          {navigation.map((item) => (
            <a
              key={item.sectionId}
              href={item.href}
              className={linkClasses(item.sectionId)}
              aria-current={activeId === item.sectionId ? "true" : undefined}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-1 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-(--motion-base) ease-(--ease-standard)",
                  activeId === item.sectionId ? "scale-x-100" : "scale-x-0",
                )}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CommandPaletteTrigger />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-3.5 font-mono text-label tracking-[0.14em] text-foreground uppercase xl:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
            <span aria-hidden="true">Menu</span>
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Sections (mobile)"
          className="border-t border-line bg-background xl:hidden"
        >
          <Container className="flex flex-col py-4">
            {navigation.map((item, index) => (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={activeId === item.sectionId ? "true" : undefined}
                className={cn(
                  "flex items-baseline gap-4 border-b border-line/60 py-3.5 last:border-b-0",
                  activeId === item.sectionId ? "text-accent-strong" : "text-foreground",
                )}
              >
                <span aria-hidden="true" className="font-mono text-caption text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-h3 font-medium">{item.label}</span>
              </a>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
