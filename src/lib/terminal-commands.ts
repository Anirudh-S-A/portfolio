import { experience } from "../data/experience.ts";
import { profile } from "../data/profile.ts";
import { projects } from "../data/projects.ts";
import { skills } from "../data/skills.ts";

/**
 * Simulated-terminal command resolver.
 *
 * SAFETY: input is matched against a fixed allow-list only. Nothing is
 * evaluated, shelled out, or interpreted — unknown input (including
 * anything that looks like code) returns a plain "not found" line.
 */
export type TerminalResult = { type: "output"; lines: string[] } | { type: "clear" };

export const terminalHelp: string[] = [
  "Available commands:",
  "  help        Show this help",
  "  about       Who is this?",
  "  projects    List projects (open the explorer for case studies)",
  "  skills      List skill groups",
  "  experience  Show the timeline in brief",
  "  contact     How to get in touch",
  "  clear       Clear the terminal",
];

function aboutLines(): string[] {
  return [
    `${profile.name} — ${profile.role}`,
    `Based in ${profile.location}.`,
    "",
    ...profile.introduction.paragraphs.flatMap((p) => wrap(p, 68)),
  ];
}

function projectsLines(): string[] {
  const lines = ["Projects (run `projects` in the explorer for case studies):", ""];
  for (const project of projects) {
    lines.push(`  ${project.slug}  ${project.title}`);
    lines.push(
      `    ${project.category} · ${project.yearLabel ?? project.year} · ${project.technologies.join(", ")}`,
    );
  }
  lines.push("", "Open /projects to search, filter, and read each case study.");
  return lines;
}

function skillsLines(): string[] {
  const lines = ["Skill groups:"];
  for (const group of skills) {
    lines.push(`  ${group.title}: ${group.items.join(", ")}`);
  }
  return lines;
}

function experienceLines(): string[] {
  const lines = ["Experience (reverse chronological):"];
  for (const entry of experience) {
    lines.push(`  ${entry.period}  ${entry.role} @ ${entry.organisation}`);
  }
  return lines;
}

function contactLines(): string[] {
  return [
    "Contact:",
    `  Email: ${profile.email}`,
    ...profile.socials.map((s) => `  ${s.label}: ${s.href}`),
    "",
    "Tip: Ctrl/Cmd + K opens the command palette from anywhere.",
  ];
}

/** Soft-wrap long lines so output stays readable in the narrow panel. */
function wrap(text: string, width: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (current && current.length + 1 + word.length > width) {
      lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function runTerminalCommand(rawInput: string): TerminalResult {
  const input = rawInput.trim().toLowerCase();
  if (!input) return { type: "output", lines: [] };

  switch (input) {
    case "help":
      return { type: "output", lines: [...terminalHelp] };
    case "about":
      return { type: "output", lines: aboutLines() };
    case "projects":
      return { type: "output", lines: projectsLines() };
    case "skills":
      return { type: "output", lines: skillsLines() };
    case "experience":
      return { type: "output", lines: experienceLines() };
    case "contact":
      return { type: "output", lines: contactLines() };
    case "clear":
      return { type: "clear" };
    default:
      return {
        type: "output",
        lines: [
          `command not found: ${rawInput.trim().split(/\s+/)[0]}`,
          "Type 'help' to see available commands.",
        ],
      };
  }
}

export const terminalQuickCommands = [
  "help",
  "about",
  "projects",
  "skills",
  "experience",
  "contact",
  "clear",
] as const;
