"use client";

import { Tooltip } from "@/components/ui/tooltip";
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
    <Tooltip label={`Switch to ${target} theme`}>
      <button
        type="button"
        suppressHydrationWarning
        onClick={toggleTheme}
        aria-label={`Switch to ${target} theme`}
        title={`Switch to ${target} theme`}
        className={cn(
          "group inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground",
          "transition-[background-color,transform] duration-(--motion-fast) ease-(--ease-standard)",
          "hover:bg-surface-sunken active:scale-90",
          className,
        )}
      >
        <span
          key={theme}
          aria-hidden="true"
          className="animate-enter text-accent-strong transition-transform duration-(--motion-base) ease-(--ease-spring-soft) group-hover:rotate-[25deg] group-hover:scale-110"
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </span>
        <span className="sr-only">theme</span>
      </button>
    </Tooltip>
  );
}
