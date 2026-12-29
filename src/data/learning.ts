/**
 * Currently learning / exploring. A living log — keep it short and
 * current. Status words are editorial, not achievements.
 */

export type LearningStatus = "Exploring" | "Reading" | "Building";

export type LearningEntry = {
  topic: string;
  status: LearningStatus;
  note: string;
};

export const learning: LearningEntry[] = [
  {
    topic: "[A topic you are exploring]",
    status: "Exploring",
    note: "One line on why it has your attention right now, and what question you are trying to answer with it.",
  },
  {
    topic: "[Something you are actively building]",
    status: "Building",
    note: "Name the project sketch or prototype, and the single skill it is meant to teach you.",
  },
  {
    topic: "[A book, course, or long read]",
    status: "Reading",
    note: "Say whose work it is and what you expect to take from it — replaces well with a real title.",
  },
];
