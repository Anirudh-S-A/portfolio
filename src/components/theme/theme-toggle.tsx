"use client";

import { cn } from "@/lib/cn";
import { useTheme } from "./theme-provider";

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

/**
 * Accessible theme toggle. Always compares against the *target* theme in
 * its label ("Switch to dark theme"); shows the current mode in a visible
 * mono label as part of the index aesthetic. Rendered only after hydration
 * state settles via ThemeProvider (SSR renders the button with a stable
 * neutral label — see aria-label fallback below).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const target = isDark ? "light" : "dark";

  return (
    <button
      type="button"
      suppressHydrationWarning
      onClick={toggleTheme}
      aria-label={`Switch to ${target} theme`}
      title={`Switch to ${target} theme`}
      className={cn(
        "group inline-flex h-10 items-center gap-2.5 rounded-full border border-line-strong bg-surface px-3.5",
        "font-mono text-label tracking-[0.14em] text-foreground uppercase shadow-raised",
        "transition-[background-color,border-color,transform] duration-(--motion-fast) ease-(--ease-standard)",
        "hover:bg-surface-raised active:translate-y-px",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="text-accent-strong transition-transform duration-(--motion-fast) ease-(--ease-standard) group-hover:rotate-[20deg]"
      >
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
      <span aria-hidden="true" suppressHydrationWarning>
        {isDark ? "Dark" : "Light"}
      </span>
      <span className="sr-only">theme</span>
    </button>
  );
}
