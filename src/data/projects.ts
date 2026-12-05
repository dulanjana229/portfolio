type Step = { title: string; text: string; image?: string };

export type Project = {
  slug: string;
  title: string;
  tag: string;
  year: string;
  summary: string;
  cover?: string;
  role: string;
  timeline: string;
  tools: string[];
  team: string;
  problem: string;
  goals: string[];
  research: { title: string; text: string }[];
  process: Step[];
  screens: string[];
  results: { value: string; label: string }[];
  learnings: string;
};

const base = {
  role: "UI/UX Designer", // TODO
  timeline: "8 weeks", // TODO
  tools: ["Figma", "FigJam"], // TODO
  team: "Solo project", // TODO
  problem: "TODO: Describe the problem users or the business faced, and why it mattered.",
  goals: [
    "TODO: Goal one",
    "TODO: Goal two",
    "TODO: Goal three",
  ],
  research: [
    { title: "Insight one", text: "TODO: What you learned and how you found it." },
    { title: "Insight two", text: "TODO: What you learned and how you found it." },
    { title: "Insight three", text: "TODO: What you learned and how you found it." },
  ],
  process: [
    { title: "Flows & structure", text: "TODO: Key decisions and why you made them." },
    { title: "Wireframes", text: "TODO: What you explored and what you discarded." },
    { title: "Visual design", text: "TODO: Style choices, components, accessibility." },
  ],
    screens: [] as string[],
  results: [
    { value: "+00%", label: "TODO: Metric one" },
    { value: "00%", label: "TODO: Metric two" },
    { value: "0.0", label: "TODO: Metric three" },
  ],
  learnings: "TODO: What you learned, what you'd do differently, and what's next.",
};

export const projects: Project[] = [
  {
    ...base,
    slug: "project-one",
    title: "FIXNOW",
    tag: "Mobile App · UI/UX",
    year: "2026",
    summary: "One-line summary of the problem and outcome.",
    cover: "/images/project-one/cover.webp",
  },
  {
    ...base,
    slug: "project-two",
    title: "GoColombo Travel",
    tag: "Web Platform · UX",
    year: "2026",
    summary: "One-line summary of the problem and outcome.",
    cover: "/images/project-two/cover.webp",
  },
  {
    ...base,
    slug: "project-three",
    title: "QuickFix",
    tag: "Dashboard · UI",
    year: "2025",
    summary: "One-line summary of the problem and outcome.",
    cover: "/images/project-three/cover.webp",
  },
  {
    ...base,
    slug: "project-four",
    title: "Gallery cafe",
    tag: "Redesign · UI/UX",
    year: "2025",
    summary: "One-line summary of the problem and outcome.",
    cover: "/images/project-four/cover.webp",
  },
];