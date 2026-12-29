"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { THEME_STORAGE_KEY, isTheme, type Theme, type ThemePreference } from "@/lib/theme";

type ThemeContextValue = {
  preference: ThemePreference;
  theme: Theme;
  setPreference: (preference: ThemePreference) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function storedPreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

/**
 * Owns theme state after hydration. The pre-paint init script
 * (src/lib/theme.ts) has already stamped <html data-theme>, so the initial
 * state here reads that attribute — no hydration mismatch, no flash.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Lazy initialisers read the pre-paint state stamped by the init script.
  // On the server they return neutral defaults; ThemeToggle opts those
  // theme-dependent nodes out of hydration warnings.
  const [preference, setPreferenceState] = useState<ThemePreference>(() =>
    typeof window === "undefined" ? "system" : storedPreference(),
  );
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document === "undefined") return "light";
    const attr = document.documentElement.dataset.theme;
    return isTheme(attr) ? attr : systemTheme();
  });

  useEffect(() => {
    // Enable smooth crossfades only after the first paint has settled.
    const raf = requestAnimationFrame(() => document.documentElement.classList.add("theme-ready"));

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (storedPreference() === "system") {
        const next = systemTheme();
        setTheme(next);
        document.documentElement.dataset.theme = next;
        document.documentElement.style.colorScheme = next;
      }
    };
    media.addEventListener("change", onSystemChange);
    return () => {
      cancelAnimationFrame(raf);
      media.removeEventListener("change", onSystemChange);
    };
  }, []);

  const applyTheme = useCallback((next: Theme) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
  }, []);

  const setPreference = useCallback(
    (next: ThemePreference) => {
      setPreferenceState(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Storage unavailable (private mode etc.) — theme still applies for the session.
      }
      applyTheme(next === "system" ? systemTheme() : next);
    },
    [applyTheme],
  );

  const toggleTheme = useCallback(() => {
    setPreference(theme === "dark" ? "light" : "dark");
  }, [setPreference, theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, theme, setPreference, toggleTheme }),
    [preference, theme, setPreference, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within <ThemeProvider>");
  return ctx;
}
