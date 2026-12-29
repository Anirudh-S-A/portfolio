"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { runTerminalCommand, terminalHelp, terminalQuickCommands } from "@/lib/terminal-commands";
import { cn } from "@/lib/cn";

type HistoryLine = { kind: "input"; text: string } | { kind: "output"; text: string };

const PROMPT = "visitor@portfolio:~$";

/**
 * Simulated terminal. Commands resolve through a fixed allow-list
 * (src/lib/terminal-commands.ts) — input is never evaluated or shelled
 * out. ArrowUp/Down recall history; quick-run chips keep it touchable.
 */
export function Terminal() {
  const [lines, setLines] = useState<HistoryLine[]>([
    { kind: "output", text: "portfolio shell — simulated, safe, and read-only." },
    { kind: "output", text: "Type 'help' to see what you can run." },
    { kind: "output", text: "" },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const command = raw.trim();
    setLines((current) => [...current, { kind: "input", text: command }]);
    if (command) {
      setHistory((current) => [command, ...current]);
    }
    setHistoryIndex(-1);

    const result = runTerminalCommand(command);
    if (result.type === "clear") {
      setLines([]);
      return;
    }
    if (result.lines.length > 0) {
      setLines((current) => [
        ...current,
        ...result.lines.map((text): HistoryLine => ({ kind: "output", text })),
      ]);
    }
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    run(input);
    setInput("");
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (history[next]) {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setInput(next >= 0 ? (history[next] ?? "") : "");
    }
  };

  const runQuick = (command: (typeof terminalQuickCommands)[number]) => {
    run(command);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="scroll-mt-24 py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          index="§"
          eyebrow="Side quest"
          title={
            <span id="terminal-heading">
              Talk to the <em className="font-light text-accent-strong italic">shell.</em>
            </span>
          }
          description="A simulated terminal over the same data files as the rest of the site. Try help, projects, or contact — nothing you type is executed anywhere."
        />

        <Reveal delay={100}>
          <div
            className="mt-12 overflow-hidden rounded-xl border border-line-strong bg-foreground text-background shadow-overlay"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="flex items-center gap-2 border-b border-background/20 px-5 py-3">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-background/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-background/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent-inverted" />
              </span>
              <span className="ml-2 font-mono text-caption tracking-[0.14em] uppercase opacity-70">
                visitor@portfolio: ~
              </span>
              <span className="ml-auto hidden font-mono text-caption opacity-50 sm:block">
                simulated · read-only
              </span>
            </div>

            <div
              ref={scrollRef}
              data-lenis-prevent
              role="log"
              aria-live="polite"
              aria-label="Terminal output"
              className="h-60 overflow-y-auto scroll-smooth px-5 py-4 font-mono text-small leading-relaxed sm:text-[0.8125rem]"
            >
              {lines.map((line, i) =>
                line.kind === "input" ? (
                  <p key={i} className="mt-2 whitespace-pre-wrap break-words">
                    <span aria-hidden="true" className="text-accent-inverted">
                      {PROMPT}{" "}
                    </span>
                    <span className="font-medium">{line.text}</span>
                  </p>
                ) : (
                  <p
                    key={i}
                    className={cn(
                      "whitespace-pre-wrap break-words opacity-85",
                      line.text === "" && "h-3",
                    )}
                    aria-hidden={line.text === ""}
                  >
                    {line.text || " "}
                  </p>
                ),
              )}

              <form onSubmit={onSubmit} className="mt-2 flex items-baseline gap-2">
                <span aria-hidden="true" className="shrink-0 text-accent-inverted">
                  {PROMPT}
                </span>
                <label htmlFor="terminal-input" className="sr-only">
                  Terminal command (try “help”)
                </label>
                <input
                  ref={inputRef}
                  id="terminal-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="help"
                  aria-describedby="terminal-hints"
                  className="w-full bg-transparent font-medium text-background caret-[var(--accent-on-inverted)] placeholder:text-background/60"
                />
              </form>
            </div>
          </div>
        </Reveal>

        <div id="terminal-hints" className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-caption tracking-[0.14em] text-faint uppercase">
            Run:
          </span>
          {terminalQuickCommands.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => runQuick(command)}
              className="inline-flex h-11 items-center rounded-full border border-line-strong bg-surface px-4 font-mono text-caption tracking-[0.08em] text-muted uppercase transition-[background-color,color,transform] duration-(--motion-fast) ease-(--ease-standard) hover:bg-surface-raised hover:text-accent-strong active:translate-y-px"
            >
              {command}
            </button>
          ))}
          <span className="ml-1 hidden font-mono text-caption text-faint md:inline">
            ↑↓ history · {terminalHelp.length - 1} commands documented by “help”
          </span>
        </div>
      </Container>
    </section>
  );
}
