"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "@/components/theme/theme-provider";
import {
  OPEN_PALETTE_EVENT,
  filterPaletteCommands,
  type PaletteCommandId,
} from "@/lib/command-commands";
import { downloadResume } from "@/lib/resume";
import { cn } from "@/lib/cn";
import { useToast } from "./toast";

const destinations: Record<string, string> = {
  home: "/",
  about: "/#about",
  projects: "/projects",
  experience: "/#experience",
  skills: "/#skills",
  writing: "/#writing",
  contact: "/#contact",
};

/**
 * Command palette (Ctrl/Cmd + K, or the header search button).
 * Accessible combobox pattern: labelled input, listbox options,
 * arrow-key navigation with aria-activedescendant, Enter to run,
 * Escape to close, focus restored to the element that opened it.
 */
export function CommandPalette() {
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const { toast } = useToast();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocusRef = useRef<Element | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => filterPaletteCommands(query), [query]);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    const target = returnFocusRef.current;
    if (target instanceof HTMLElement) target.focus();
  }, []);

  const openPalette = useCallback(() => {
    returnFocusRef.current = document.activeElement;
    setOpen(true);
  }, []);

  // Global shortcut + header-trigger event.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => {
          if (!current) returnFocusRef.current = document.activeElement;
          return !current;
        });
        if (open) {
          setQuery("");
          setActiveIndex(0);
        }
      }
    };
    const onOpenEvent = () => openPalette();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpenEvent);
    };
  }, [open, openPalette]);

  // Focus the input when opened; scroll the active option into view.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const runCommand = useCallback(
    (id: PaletteCommandId) => {
      closePalette();
      if (id === "theme") {
        toggleTheme();
        toast("Theme switched", "The palette command flipped light/dark — your choice is saved.");
        return;
      }
      if (id === "resume") {
        void (async () => {
          const result = await downloadResume();
          if (result.ok) {
            toast(
              "Résumé download started",
              "Placeholder file until a real résumé replaces it in public/.",
            );
          } else {
            toast("Résumé unavailable", result.reason);
          }
        })();
        return;
      }
      const href = destinations[id];
      if (href) router.push(href);
    },
    [closePalette, router, toggleTheme, toast],
  );

  if (!open) return null;

  const onInputKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const command = results[activeIndex];
      if (command) runCommand(command.id);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[10vh] pb-4"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close command palette"
        className="absolute inset-0 cursor-default bg-[color-mix(in_srgb,var(--foreground)_0%,transparent)] backdrop-blur-md backdrop-saturate-[1.5]"
        onClick={closePalette}
        tabIndex={-1}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="palette-enter relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/25 bg-[color-mix(in_srgb,var(--surface)_72%,transparent)] shadow-[0_24px_64px_-16px_rgb(0_0_0/0.35),inset_0_1px_0_rgb(255_255_255/0.22)] backdrop-blur-2xl backdrop-saturate-[1.5]"
        onKeyDown={(event) => {
          // Simple focus trap: Tab cycles only within the dialog.
          if (event.key !== "Tab") return;
          const focusable = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              'input, button:not([tabindex="-1"]), a[href]',
            ),
          ).filter((el) => !el.hasAttribute("disabled"));
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (!first || !last) return;
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] px-5">
          <span aria-hidden="true" className="font-mono text-accent-strong">
            ⌘
          </span>
          <label htmlFor="command-palette-input" className="sr-only">
            Search commands
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="command-palette-list"
            aria-activedescendant={
              results.length > 0 ? `palette-option-${results[activeIndex]?.id}` : undefined
            }
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Type a command — try “theme” or “resume”…"
            className="h-14 w-full bg-transparent text-body-lg text-foreground outline-none placeholder:text-faint"
          />
          <kbd
            aria-hidden="true"
            className="hidden shrink-0 rounded border border-[color-mix(in_srgb,var(--foreground)_18%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_8%,transparent)] px-2 py-0.5 font-mono text-caption text-muted sm:block"
          >
            ESC
          </kbd>
        </div>

        {results.length > 0 ? (
          <ul
            ref={listRef}
            data-lenis-prevent
            id="command-palette-list"
            role="listbox"
            aria-label="Commands"
            className="max-h-[50vh] overflow-y-auto p-2"
          >
            {results.map((command, index) => (
              <li
                key={command.id}
                id={`palette-option-${command.id}`}
                data-index={index}
                role="option"
                aria-selected={index === activeIndex}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => runCommand(command.id)}
                className={cn(
                  "flex cursor-default items-center justify-between gap-4 rounded-md px-3.5 py-3",
                  index === activeIndex ? "bg-accent-subtle" : "bg-transparent",
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "font-mono text-caption",
                      index === activeIndex ? "text-accent-strong" : "text-faint",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-body font-medium text-foreground">{command.label}</span>
                </span>
                <span className="font-mono text-caption text-faint">{command.hint}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-8 text-center text-body text-muted" role="status">
            No commands match “{query}”. Try “projects”, “theme”, or “resume”.
          </p>
        )}

        <p className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] px-5 py-3 font-mono text-caption text-muted">
          <span>
            <kbd aria-label="Arrow down">↑↓</kbd> navigate
          </span>
          <span>
            <kbd aria-label="Enter">↵</kbd> run
          </span>
          <span>
            <kbd aria-label="Escape">esc</kbd> close
          </span>
          <span className="ml-auto hidden sm:inline">Ctrl/⌘ + K anywhere</span>
        </p>
      </div>
    </div>
  );
}

/** Header search affordance — opens the palette and advertises its shortcut. */
const emptySubscribe = () => () => {};

export function CommandPaletteTrigger() {
  const isMac = useSyncExternalStore(
    emptySubscribe,
    () => /mac|iphone|ipad/i.test(window.navigator.platform),
    () => false,
  );

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_PALETTE_EVENT))}
      aria-label={`Open command palette (${isMac ? "Command" : "Control"} + K)`}
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-full px-3 text-muted",
        "transition-[background-color,color,transform] duration-(--motion-fast) ease-(--ease-standard) hover:bg-surface-sunken hover:text-foreground active:scale-90",
      )}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <kbd
        aria-hidden="true"
        className="hidden rounded border border-line-strong bg-surface-sunken px-1.5 py-0.5 font-mono text-caption whitespace-nowrap text-faint normal-case 2xl:inline-block"
      >
        {isMac ? "⌘K" : "Ctrl K"}
      </kbd>
    </button>
  );
}
