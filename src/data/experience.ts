/**
 * Experience timeline. Placeholders only — replace with real roles in
 * reverse chronological order, most recent first. Describe scope and
 * responsibility honestly; do not invent metrics or achievements.
 */

export type ExperienceEntry = {
  /** Placeholder — e.g. "Software Engineer". */
  role: string;
  /** Placeholder — e.g. "[Organisation]". */
  organisation: string;
  /** Placeholder — e.g. "2023 — Present". */
  period: string;
  summary: string;
  highlights: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "[Most recent role]",
    organisation: "[Organisation]",
    period: "[Start] — Present",
    summary:
      "One or two sentences on the scope of the role: the team, the product surface you owned, and the kind of problems that defined the work.",
    highlights: [
      "[A responsibility you held — describe scope, not invented outcomes.]",
      "[A system or surface you owned end to end.]",
    ],
  },
  {
    role: "[Previous role]",
    organisation: "[Organisation]",
    period: "[Start] — [End]",
    summary:
      "Summarise what this role was and how it connects to the current one. Continuity of craft is a strength — name it plainly.",
    highlights: [
      "[A concrete responsibility or surface you worked on.]",
      "[A skill this role added that you still use daily.]",
    ],
  },
  {
    role: "[Earlier role / education]",
    organisation: "[Organisation]",
    period: "[Start] — [End]",
    summary:
      "The origin story in brief: where the path started and what pulled it toward the work you do now.",
    highlights: ["[The starting point — projects, study, or a first role.]"],
  },
];
