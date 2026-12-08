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
  figmaLink?: string;
};

const base1 = {
  role: "UI/UX Designer",
  timeline: "2 days",
  tools: ["Figma", "Claude AI"],
  team: "Solo project",
  problem: "When something breaks at home, like a leaking pipe or a faulty socket, people want help fast. Today they ask friends, scroll through classified listings, or call numbers from social media. They can't tell who is reliable, what it will cost, or when someone will arrive. The result is wasted time, uncertainty, and a real risk of hiring the wrong person.",
  goals: [
    "Let users find the right service in a few taps",
    "Build trust through verified profiles, ratings, and clear pricing",
    "Make requesting a professional fast, with a clear status after booking",
  ],
  research: [
    { title: "Speed matters most in urgent repairs.", text: "Users with a problem like a leak want the shortest path to help. This led me to put service categories and a search bar on the Home screen so they can start immediately." },
    { title: "Trust decides who gets chosen.", text: 'People pick a professional based on proof: verification badges, ratings, reviews, and experience. I made these visible in the list and on the profile, using green consistently for "verified."' },
    { title: "Uncertainty causes drop-off after booking.", text: "Users want to know what happens next, such as whether the request was accepted, when the professional is arriving, and what to do if no one is available. I designed a clear confirmation screen and a request status screen that covers edge cases." },
  ],
  process: [
    { title: "Flows & structure", text: "I kept it to a single focused flow of about 8 screens rather than a wide set of features, because the goal was a complete, well-considered experience within 2 days. I also planned the edge case early: what happens when no professional accepts the request.", image: "/images/project-one/flow.webp" },
    { title: "Wireframes", text: "I started with low-fidelity wireframes to settle layout and hierarchy before styling. I explored two Home layouts, a category grid and a search-first layout, and chose the category grid with a prominent search bar because it supports both browsing and quick intent. I dropped extra features like in-app chat and payments to keep the main flow clear.", image: "/images/project-one/wireframes.webp"},
    { title: "Visual design", text: "I chose a clean white interface with deep navy text for readability, a blue/teal primary color to signal reliability, and green reserved for verified status and success states. I built a mini design system covering color, typography, buttons, cards, inputs, and status chips so screens stay consistent and developers can reuse components. I checked text contrast and kept tap targets large enough for one-handed mobile use.", image: "/images/project-one/visual_design.webp"},
  ],
    screens: [
      "/images/project-one/screen-1.webp",
      "/images/project-one/screen-2.webp",
      "/images/project-one/screen-3.webp",
      "/images/project-one/screen-4.webp",
      "/images/project-one/screen-5.webp",
      "/images/project-one/screen-6.webp",
      "/images/project-one/screen-7.webp",
      "/images/project-one/screen-8.webp",
    ] as string[],

  
  results: [
    { value: "8", label: "screens covering the full journey" },
    { value: "1", label: "clickable prototype" },
    { value: "1", label: "mini design system with developer handoff" },
  ],
  learnings: "With only 2 days, I focused on one end-to-end journey and made sure it was polished rather than adding features. With more time, I would test the prototype with 5 users to check how quickly they find and book a professional, add a payment and rating step after the job, and refine the no-professional-available edge case. This project reinforced how much trust cues influence decisions in service apps.",
};

const base2 = {
  role: "UI/UX Designer", // TODO
  timeline: "2 days", // TODO
  tools: ["Figma", "FigJam"], // TODO
  team: "Solo project", // TODO
  problem: "When something breaks at home, like a leaking pipe or a faulty socket, people want help fast. Today they ask friends, scroll through classified listings, or call numbers from social media. They can't tell who is reliable, what it will cost, or when someone will arrive. The result is wasted time, uncertainty, and a real risk of hiring the wrong person.",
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

const base3 = {
  role: "UI/UX Designer", // TODO
  timeline: "2 days", // TODO
  tools: ["Figma", "FigJam"], // TODO
  team: "Solo project", // TODO
  problem: "When something breaks at home, like a leaking pipe or a faulty socket, people want help fast. Today they ask friends, scroll through classified listings, or call numbers from social media. They can't tell who is reliable, what it will cost, or when someone will arrive. The result is wasted time, uncertainty, and a real risk of hiring the wrong person.",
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

const base4 = {
  role: "UI/UX Designer", // TODO
  timeline: "2 days", // TODO
  tools: ["Figma", "FigJam"], // TODO
  team: "Solo project", // TODO
  problem: "When something breaks at home, like a leaking pipe or a faulty socket, people want help fast. Today they ask friends, scroll through classified listings, or call numbers from social media. They can't tell who is reliable, what it will cost, or when someone will arrive. The result is wasted time, uncertainty, and a real risk of hiring the wrong person.",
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
    ...base1,
    slug: "project-one",
    title: "FIXNOW",
    tag: "Mobile App · UI/UX",
    year: "2026",
    summary: "A mobile service marketplace that helps people find a trusted professional and request a repair in under a minute.",
    cover: "/images/project-one/cover.webp",
    figmaLink: "https://www.figma.com/proto/Weu9V0NCq3lANrcIa5kGMZ/FixNow-%E2%80%94-UI-UX-Practical-Challenge--Webtezza-?node-id=191-4624&p=f&viewport=45%2C253%2C0.16&t=xOeQqAj2fzFguCrj-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=191%3A4624&page-id=68%3A1151",
  },
  {
    ...base2,
    slug: "project-two",
    title: "GoColombo Travel",
    tag: "Web Platform · UX",
    year: "2026",
    summary: "One-line summary of the problem and outcome.",
    cover: "/images/project-two/cover.webp",
  },
  {
    ...base3,
    slug: "project-three",
    title: "QuickFix",
    tag: "Dashboard · UI",
    year: "2025",
    summary: "One-line summary of the problem and outcome.",
    cover: "/images/project-three/cover.webp",
  },
  {
    ...base4,
    slug: "project-four",
    title: "Gallery cafe",
    tag: "Redesign · UI/UX",
    year: "2025",
    summary: "One-line summary of the problem and outcome.",
    cover: "/images/project-four/cover.webp",
  },
];