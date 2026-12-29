export const THEME_STORAGE_KEY = "portfolio-theme";

export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";

export function isTheme(value: string | null | undefined): value is Theme {
  return value === "light" || value === "dark";
}

/**
 * Inline script injected in <head> (see app/layout.tsx). Runs before first
 * paint: reads the persisted preference, falls back to the OS colour
 * scheme, and stamps data-theme + color-scheme on <html> so there is no
 * flash of the wrong theme. Keep dependency-free and exception-safe.
 */
export const themeInitScript = `(function(){try{document.documentElement.classList.add("js");var p=localStorage.getItem("${THEME_STORAGE_KEY}");var t=p==="light"||p==="dark"?p:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;
