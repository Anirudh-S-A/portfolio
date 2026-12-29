/**
 * Technical skills, grouped. Replace every group and item with your real
 * toolkit. No proficiency scores are stored — they age badly and say
 * little; grouping and recency say more.
 */

export type SkillGroup = {
  title: string;
  /** Short orientation line for the group. */
  note: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Build",
    note: "Languages and frameworks used to ship product.",
    items: ["TypeScript", "React", "Next.js", "Node.js", "[Add yours]"],
  },
  {
    title: "Design in code",
    note: "The overlap where this portfolio lives.",
    items: ["Tailwind CSS", "Design tokens", "Accessibility (WCAG)", "Motion", "[Add yours]"],
  },
  {
    title: "Ship & measure",
    note: "Day-to-day engineering practice.",
    items: ["Git", "CI/CD", "Vercel", "Testing", "[Add yours]"],
  },
  {
    title: "Tools",
    note: "The bench, not the highlight reel.",
    items: ["Figma", "Linear / GitHub Issues", "pnpm", "[Add yours]"],
  },
];
