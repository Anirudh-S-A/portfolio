/**
 * Command-palette catalogue (pure data + filtering).
 * `action` is interpreted by the palette component — this module never
 * touches the DOM, router, or theme, which keeps it unit-testable.
 */
export type PaletteCommandId =
  | "home"
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "writing"
  | "contact"
  | "resume"
  | "theme";

export type PaletteCommand = {
  id: PaletteCommandId;
  label: string;
  hint: string;
  keywords: string;
};

export const paletteCommands: PaletteCommand[] = [
  { id: "home", label: "Go to Home", hint: "Top of page", keywords: "home top intro start index" },
  {
    id: "about",
    label: "Go to About",
    hint: "Section 05",
    keywords: "about bio person principles",
  },
  {
    id: "projects",
    label: "Go to Projects",
    hint: "Project explorer",
    keywords: "projects work portfolio case studies explorer",
  },
  {
    id: "experience",
    label: "Go to Experience",
    hint: "Section 04",
    keywords: "experience jobs career timeline history",
  },
  {
    id: "skills",
    label: "Go to Skills",
    hint: "Section 03",
    keywords: "skills technologies stack tools",
  },
  {
    id: "writing",
    label: "Go to Writing",
    hint: "Section 07",
    keywords: "writing blog articles essays notes",
  },
  {
    id: "contact",
    label: "Go to Contact",
    hint: "Section 08",
    keywords: "contact email hire say hello",
  },
  { id: "resume", label: "Download résumé", hint: "PDF", keywords: "resume cv download pdf" },
  {
    id: "theme",
    label: "Switch theme",
    hint: "Light / dark",
    keywords: "theme dark light mode toggle switch",
  },
];

export function filterPaletteCommands(query: string): PaletteCommand[] {
  const q = query.trim().toLowerCase();
  if (!q) return paletteCommands;
  const words = q.split(/\s+/);
  return paletteCommands.filter((cmd) => {
    const haystack = `${cmd.label} ${cmd.hint} ${cmd.keywords}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

/** Custom event used by the header trigger button to open the palette. */
export const OPEN_PALETTE_EVENT = "portfolio:open-command-palette";

export function openCommandPalette(): void {
  window.dispatchEvent(new CustomEvent(OPEN_PALETTE_EVENT));
}
