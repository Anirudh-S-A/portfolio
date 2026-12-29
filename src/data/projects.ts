/**
 * Project content model — the single source of truth for every project
 * surface (homepage featured rows, /projects explorer, case-study pages).
 *
 * IMPORTANT: only verified, real projects should be published here.
 * The entries below are `status: "example"` TEMPLATE projects: fully
 * structured so the explorer, filters, and case-study layout can be
 * exercised end-to-end, but clearly labelled as templates in the UI.
 * Replace them with real projects (and flip status to "verified") as
 * verified information becomes available. Never invent metrics,
 * results, or links for a real entry.
 */

export type ProjectPattern = "dots" | "lines" | "grid" | "rings";

export type ProjectMedia = {
  /** Omit src when no real image exists yet — the UI renders a labelled pattern tile instead. */
  src?: string;
  alt: string;
  caption?: string;
  pattern?: ProjectPattern;
};

export type TechnicalChallenge = {
  challenge: string;
  solution: string;
};

export type MlDataset = {
  name: string;
  description: string;
  /** e.g. "[n] rows · [source]" — placeholders until the dataset is real. */
  size?: string;
};

export type MlMetric = {
  name: string;
  value: string;
  note?: string;
};

export type MlDetails = {
  datasets: MlDataset[];
  modelArchitecture: string[];
  training: string[];
  metrics: MlMetric[];
  visualisations: ProjectMedia[];
  results: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Long-form paragraphs for the case-study introduction. */
  description: string[];
  category: string;
  /** Numeric year for sorting; display uses `yearLabel` when present. */
  year: number;
  yearLabel?: string;
  role: string;
  technologies: string[];
  thumbnail?: ProjectMedia;
  screenshots: ProjectMedia[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  /** "example" entries are labelled templates in the UI; "verified" are real. */
  status: "example" | "verified";
  /** Abstract pattern used when no thumbnail image exists yet. */
  pattern: ProjectPattern;

  // Case-study fields — all optional: sections render only when present.
  problem?: string;
  motivation?: string;
  architecture?: string[];
  implementation?: string[];
  challenges?: TechnicalChallenge[];
  results?: string[];
  lessonsLearned?: string[];
  futureImprovements?: string[];

  /** Present only for AI/ML projects. */
  ml?: MlDetails;
};

export const projects: Project[] = [
  {
    slug: "example-web-platform",
    title: "[Example] Web Platform",
    summary:
      "Template entry showing the full case-study structure for a web application. Replace every field with a real, verified project — title, stack, links, and outcomes included.",
    description: [
      "Example introduction paragraph. Describe what this project is, who it serves, and why it exists — in the plain language a stranger could act on. This text exists only to demonstrate the case-study layout.",
      "Example second paragraph. Note the constraints that shaped the work: timeline, team size, platform, or legacy. Real constraints make real case studies credible.",
    ],
    category: "Web Application",
    year: 2026,
    yearLabel: "[Year]",
    role: "[Your role — e.g. Design + build]",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    screenshots: [
      {
        alt: "Example screenshot placeholder — main interface",
        caption: "Main interface (placeholder)",
        pattern: "dots",
      },
      {
        alt: "Example screenshot placeholder — detail view",
        caption: "Detail view (placeholder)",
        pattern: "grid",
      },
    ],
    featured: true,
    status: "example",
    pattern: "dots",
    problem:
      "Example problem statement: state the user problem in one or two sentences — who hurts, how, and why the existing options were not enough. Replace with the verified problem this project actually solved.",
    motivation:
      "Example motivation: why this project, why now, and what success would look like. Motive stated plainly beats impact theatre.",
    architecture: [
      "Example: one paragraph on the system shape — clients, services, data flow — as a short narrative, not a diagram dump.",
      "Example: the key structural decision and what alternative was rejected, with the reason.",
    ],
    implementation: [
      "Example: how the interface was built — component structure, state strategy, and the design system (if any) it follows.",
      "Example: how data moves from storage to screen, including caching and error states.",
    ],
    challenges: [
      {
        challenge:
          "Example challenge: the hardest constraint encountered (performance, legacy, accessibility…).",
        solution: "Example solution: the concrete approach taken, and how its effect was checked.",
      },
      {
        challenge: "Example second challenge: where the first plan failed or had to change.",
        solution: "Example response: what replaced it, and the trade-off accepted.",
      },
    ],
    results: [
      "Example results placeholder — replace with verified, measured outcomes only. If a result cannot be verified, describe the shipped capability instead of a number.",
    ],
    lessonsLearned: [
      "Example lesson: one specific thing this project taught you, tied to a decision above — not a generic maxim.",
    ],
    futureImprovements: [
      "Example: the next honest step — a missing capability, a scalability cliff, or a usability gap you already know about.",
    ],
  },
  {
    slug: "example-ml-study",
    title: "[Example] ML Study",
    summary:
      "Template entry for an AI/ML project, demonstrating the extended case-study fields: datasets, model architecture, training, evaluation metrics, and visualisations.",
    description: [
      "Example introduction: the prediction or generation task, the audience for its output, and why a learned model (rather than a rule) fits the problem.",
    ],
    category: "AI / Machine Learning",
    year: 2026,
    yearLabel: "[Year]",
    role: "[Your role — e.g. Data + modelling + interface]",
    technologies: ["Python", "Scikit-learn", "Pandas", "TypeScript"],
    screenshots: [],
    featured: true,
    status: "example",
    pattern: "rings",
    problem:
      "Example problem: the task framed as an input → output contract, plus how success will be judged before any modelling starts.",
    motivation:
      "Example motivation: why this dataset and this question — curiosity is a valid answer when stated honestly.",
    architecture: [
      "Example: end-to-end pipeline shape — ingestion, feature preparation, training, evaluation, and (if any) serving.",
    ],
    implementation: [
      "Example: notebook-to-product path — what stayed exploratory, what was hardened into code.",
    ],
    challenges: [
      {
        challenge: "Example challenge: leakage, imbalance, or a metric that lied.",
        solution:
          "Example solution: the split, resampling, or evaluation change that fixed the measurement.",
      },
    ],
    results: [
      "Example: headline qualitative finding in words. Attach verified numbers only in the metrics table below.",
    ],
    lessonsLearned: ["Example lesson: the evaluation habit this project forced you to learn."],
    futureImprovements: [
      "Example: more/better data, a stronger baseline comparison, or deployment hardening.",
    ],
    ml: {
      datasets: [
        {
          name: "[Dataset name]",
          description:
            "Example dataset description: what each row represents, where it came from, licensing/permission status, and known biases or gaps.",
          size: "[n] rows · [source]",
        },
        {
          name: "[Held-out evaluation set]",
          description:
            "Example: how the evaluation split was carved out, and why that split (temporal, grouped, stratified) matches the deployment setting.",
          size: "[n] rows · held out",
        },
      ],
      modelArchitecture: [
        "Example: the model family chosen (e.g. gradient-boosted trees / small neural network) and the features that feed it.",
        "Example: the baseline every model must beat, and why that baseline is the honest comparator.",
      ],
      training: [
        "Example: training procedure — validation scheme, hyperparameter search space, and the stopping criterion.",
        "Example: compute and reproducibility notes (seed, environment, data version) a reader could repeat.",
      ],
      metrics: [
        {
          name: "[Primary metric]",
          value: "—",
          note: "Placeholder — record the verified value and the split it was measured on.",
        },
        {
          name: "[Secondary metric]",
          value: "—",
          note: "Placeholder — include the baseline's value alongside, never alone.",
        },
      ],
      visualisations: [
        {
          alt: "Example visualisation placeholder — metric curves",
          caption: "Training/evaluation curves (placeholder)",
          pattern: "rings",
        },
        {
          alt: "Example visualisation placeholder — error analysis",
          caption: "Error analysis (placeholder)",
          pattern: "lines",
        },
      ],
      results: [
        "Example ML results: state the finding qualitatively here; the verified numbers belong in the metrics table above.",
      ],
    },
  },
  {
    slug: "example-open-source-tool",
    title: "[Example] Open-Source Tool",
    summary:
      "Template entry for a developer tool or open-source project, showing how a non-featured project appears in the explorer and its own case-study page.",
    description: [
      "Example introduction: who uses the tool, the job it does in their workflow, and where it sits (CLI, library, plugin).",
    ],
    category: "Developer Tool",
    year: 2025,
    yearLabel: "[Year]",
    role: "[Your role — e.g. Author / maintainer]",
    technologies: ["TypeScript", "Node.js"],
    screenshots: [],
    githubUrl: undefined,
    featured: false,
    status: "example",
    pattern: "grid",
    problem:
      "Example problem: the friction in a developer workflow that this tool removes, stated from the user's seat.",
    motivation:
      "Example motivation: scratch-your-own-itch, learning goal, or community gap — whichever is true.",
    architecture: [
      "Example: package structure and the public API surface, in one short narrative.",
    ],
    implementation: [
      "Example: CLI/library implementation notes — parsing, error handling, and test strategy.",
    ],
    challenges: [
      {
        challenge:
          "Example challenge: an edge case in real-world inputs, or API design that had to change after feedback.",
        solution: "Example solution: the versioned fix and how the test suite now guards it.",
      },
    ],
    results: [
      "Example results placeholder — adoption numbers only when verified and sourced; otherwise describe shipped capability.",
    ],
    lessonsLearned: [
      "Example lesson: what maintaining a public interface with real users taught you.",
    ],
    futureImprovements: [
      "Example: the roadmap item you would build next, and what is blocking it.",
    ],
  },
];

/** Featured projects, in data order. */
export const featuredProjects: Project[] = projects.filter((p) => p.featured);

/** All categories present in the data, alphabetically. */
export const projectCategories: string[] = [...new Set(projects.map((p) => p.category))].sort();

/** All technologies present in the data, alphabetically. */
export const projectTechnologies: string[] = [
  ...new Set(projects.flatMap((p) => p.technologies)),
].sort();

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Previous/next neighbours in data order (wraps around); nulls when alone. */
export function getProjectNeighbors(project: Project): {
  prev: Project | null;
  next: Project | null;
} {
  if (projects.length < 2) return { prev: null, next: null };
  const index = projects.findIndex((p) => p.slug === project.slug);
  if (index === -1) return { prev: null, next: null };
  const prev = projects[(index - 1 + projects.length) % projects.length] ?? null;
  const next = projects[(index + 1) % projects.length] ?? null;
  return { prev, next };
}

/**
 * Related projects: same category first, then the rest, newest first —
 * excluding the project itself. Capped at `limit`.
 */
export function getRelatedProjects(project: Project, limit = 3): Project[] {
  const others = projects.filter((p) => p.slug !== project.slug);
  const byRecency = (a: Project, b: Project) => b.year - a.year || a.title.localeCompare(b.title);
  const sameCategory = others.filter((p) => p.category === project.category).sort(byRecency);
  const rest = others.filter((p) => p.category !== project.category).sort(byRecency);
  return [...sameCategory, ...rest].slice(0, limit);
}
