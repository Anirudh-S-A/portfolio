/**
 * Writing highlights. Placeholders until real pieces exist — date and
 * length are left blank rather than invented. `href` is optional:
 * entries without a URL render as an index row, not a dead link.
 */

export type WritingEntry = {
  title: string;
  /** e.g. "Essay", "Field notes", "Tutorial". */
  kind: string;
  /** Placeholder date — replace with the real one. */
  date: string;
  dek: string;
  href?: string;
};

export const writing: WritingEntry[] = [
  {
    title: "[Title of a piece you have written]",
    kind: "Essay",
    date: "[Date]",
    dek: "One sentence that promises the argument of the piece — the question it asks, not a summary of its contents.",
  },
  {
    title: "[Title of a technical write-up]",
    kind: "Field notes",
    date: "[Date]",
    dek: "What you built or learned, stated plainly. Readers decide from this line whether to click.",
  },
  {
    title: "[Title of a shorter note or talk]",
    kind: "Talk / notes",
    date: "[Date]",
    dek: "A talk, a thread, or distilled notes — whatever format the work actually lives in.",
  },
];
