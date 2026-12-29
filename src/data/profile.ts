/**
 * Profile and site copy — single source of truth for personal details.
 * Values wrapped in [brackets] are placeholders: replace them with real
 * details. Do not invent metrics or achievements here.
 */

export type SocialLink = {
  label: string;
  href: string;
  /** e.g. "GitHub (opens in a new tab)" — expanded by the component. */
  note?: string;
};

export type Profile = {
  /** Placeholder — replace with your name. */
  name: string;
  /** Two-letter monogram used in the header/footer mark. */
  initials: string;
  role: string;
  /** Placeholder — replace with your city/region. */
  location: string;
  /** Placeholder — replace with a real inbox you monitor. */
  email: string;
  /** Public GitHub username for the activity section. Placeholder until set. */
  githubUsername: string;
  /** Portrait photo under public/ (hero specimen card, About, OG image). */
  photo: string;
  photoAlt: string;
  status: string;
  hero: {
    eyebrow: string;
    /** Rendered large; `accent` is italicised in the signal colour. */
    headlineLead: string;
    headlineAccent: string;
    headlineRest: string;
    summary: string;
  };
  introduction: {
    lede: string;
    paragraphs: string[];
    facts: Array<{ label: string; value: string }>;
  };
  about: {
    paragraphs: string[];
    principles: Array<{ title: string; description: string }>;
  };
  contact: {
    headingLead: string;
    headingAccent: string;
    body: string;
  };
  socials: SocialLink[];
};

export const profile: Profile = {
  name: "Anirudh S A",
  initials: "ASA",
  role: "[Role — Associate Software Engineer]",
  location: "[Bengalure, India]",
  email: "hello@yourname.dev",
  githubUsername: "Anirudh-S-A",
  photo: "/me.jpeg",
  photoAlt: "Portrait of Anirudh in profile, looking out over the sea",
  status: "[Current status — Open to opportunities]",
  hero: {
    eyebrow: "Portfolio · Index of work and notes",
    headlineLead: "Building",
    headlineAccent: "considered",
    headlineRest: "digital products.",
    summary:
      "I design and build for the web with care for typography, motion, and the details most people feel but never name. This page is the index — the work, the skills, and the paper trail are below.",
  },
  introduction: {
    lede: "A short, honest introduction belongs here — who you are, what you build, and why.",
    paragraphs: [
      "Replace this paragraph with two or three sentences about your path into your craft: where you started, what kinds of problems pull you in, and the work you want more of. Keep it specific and plain; specifics read as confidence.",
      "Use this second paragraph for how you work: the constraints you enjoy, the tools you reach for, and how you decide when something is finished. Readers hire judgement as much as output, so describe both.",
    ],
    facts: [
      { label: "Role", value: "[Current role / focus]" },
      { label: "Based in", value: "[City, Country]" },
      { label: "Focus", value: "[e.g. Frontend, product engineering]" },
      { label: "Currently", value: "[What you are doing now]" },
    ],
  },
  about: {
    paragraphs: [
      "This is the longer version: background, interests, and the thread that connects the projects above. Write it in your own voice, in first person, and cut anything that sounds like a bio template.",
      "Close with what you are looking for next — a role, a collaboration, a problem worth a year — so the right reader can act on it without guessing.",
    ],
    principles: [
      {
        title: "Craft is a feature",
        description:
          "Typography, spacing, and motion are not decoration on the product — they are the product, felt on every interaction.",
      },
      {
        title: "Constraints breed identity",
        description:
          "A small, deliberate system beats a pile of options. Limits are what make a design recognisable as yours.",
      },
      {
        title: "Finish, then polish",
        description:
          "Ship the honest version first, then sweat the last ten percent where users actually notice it.",
      },
    ],
  },
  contact: {
    headingLead: "Start a",
    headingAccent: "conversation.",
    body: "Have a role, a project, or a problem worth solving? The fastest route is email — write like a human, and expect a human reply. (Replace the address in src/data/profile.ts with your real inbox.)",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/Anirudh-S-A", note: "opens in a new tab" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-username",
      note: "opens in a new tab",
    },
    { label: "Twitter / X", href: "https://x.com/your-username", note: "opens in a new tab" },
  ],
};
