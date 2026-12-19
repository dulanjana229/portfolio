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
  role: "UI/UX Designer",
  timeline: "9 Days",
  tools: ["Figma"],
  team: "Solo project",
  problem: "Visitors to Sri Lanka often book airport pickups and tours through messages, calls, or confusing forms. They can't easily compare vehicles, see the price upfront, or trust that the driver will arrive. The company also had no simple way to manage bookings and its fleet.",
  goals: [
    "Let travelers book a transfer in under 2 minutes",
    "Show vehicle options and the full price before payment",
    "Give staff an admin dashboard to manage bookings and cars",
  ],
  research: [
    { title: "Travelers start with a route, not a vehicle.", text: "People arrive knowing the pickup and destination (for example, Airport → Kandy). I put the booking bar in the hero so they can start immediately." },
    { title: "Price clarity builds trust.", text: "Hidden costs put off first-time visitors. The booking flow keeps a running summary of vehicle, extras, total, and deposit on screen at all times." },
    { title: "Different trips need different pricing.", text: "Some users want a one-way transfer, others a full day. I added Distance, Hourly, and Flat Rate tabs in the first step." },
  ],
  process: [
    { title: "Flows & structure", text: "I mapped the journey into 4 steps: Ride Details → Choose a Vehicle → Contact Details → Booking Summary. A step indicator shows progress, and a ride summary stays visible so users never lose context. I also planned a separate admin flow: Overview, Bookings, Vehicles, and Add/Edit Car." , image: "/images/project-two/flow.webp" },
    { title: "Wireframes", text: "I explored the booking form as a single long page versus a multi-step flow, and chose steps to reduce overload on one screen. For vehicles, I compared a grid with a list, and chose a list with expandable 'More Info' for specs, so users can compare price and capacity quickly." , image: "/images/project-two/wireframes.webp"},
    { title: "Visual design", text: "A navy and indigo palette signals reliability and premium service. Rounded inputs, soft shadows, and generous white space keep the interface clean. The same components (buttons, cards, form fields) are reused across the public site and the admin dashboard, so the product feels consistent." , image: "/images/project-two/visual.webp"},
  ],
    screens: [
      "/images/project-two/screen-1.webp",
      "/images/project-two/screen-2.webp",
      "/images/project-two/screen-3.webp",
      "/images/project-two/screen-4.webp",
      "/images/project-two/screen-5.webp",
      "/images/project-two/screen-6.webp",
      "/images/project-two/screen-7.webp",
      "/images/project-two/screen-8.webp",
    ] as string[],
  results: [
    { value: "10+", label: "pages designed" },
    { value: "4", label: "step booking flow" },
    { value: "5", label: "admin dashboard screens" },
  ],
  learnings: "Designing the booking flow taught me how much a running price summary and clear step progress reduce hesitation. Designing the admin side showed me the importance of connecting both ends of a product. Next, I would fix the currency and brand naming inconsistencies, improve contrast on the hero, enrich the dashboard with revenue and pending requests, and design the mobile version.",
};

const base3 = {
  role: "UI/UX Designer",
  timeline: "2 days", 
  tools: ["Figma", "Claude AI"], 
  team: "Solo project", 
  problem: "Event organizers need to check ticket sales constantly, but a dashboard full of equal-weight numbers makes it hard to tell what matters right now. They need to see today's sales, what's performing best, and which events need help, without digging.",
  goals: [
    "Show live ticket sales for today at a glance",
    "Highlight best-selling categories and events",
    "Turn data into clear next actions for the organizer",
  ],
  research: [
    { title: "Organizers check 'today' first", text: "The first question is how sales are going right now. I made 'Tickets Sold Today' the largest, most colorful card, with a live indicator, a daily target and sales by hour." },
    { title: "Numbers need context.", text: "A raw total doesn't say whether things are going well. Every metric has a comparison (vs yesterday or last week), and a delta chip shows direction at a glance." },
    { title: "Alerts beat charts.", text: "Organizers don't want to hunt for problems. I added three insight cards at the top that say what's almost sold out, what's behind pace, and when sales peak." },
  ],
  process: [
    { title: "Flows & structure", text: "I organized the page by priority: insights, then today's performance and KPIs, then best sellers and revenue, then event progress, then the latest orders. The sidebar keeps core areas (Dashboard, Orders, Events, Customers, Analytics, Reviews) one click away." , image: "/images/project-three/flow.webp" },
    { title: "Wireframes", text: "I started with a modular grid of cards so each section has one clear job. The two required sections, 'Tickets Sold Today' and 'Best Selling,' are the most prominent modules." , image: "/images/project-three/wireframes.webp" },
    { title: "Visual design", text: "I used a purple-to-blue accent for primary actions and key numbers, soft white cards on a light background, and green, amber and red for status. Charts are minimal, with sparklines in KPI cards, a donut with a ranked list for categories, and a smooth area chart with a peak-day tooltip for revenue." , image: "/images/project-three/visuals.webp" },
  ],
    screens: [
      "/images/project-three/screen-1.webp"
    ] as string[],
  results: [
    { value: "1", label: "high-fidelity dashboard" },
    { value: "2", label: "requested sections delivered" },
    { value: "10+", label: "reusable components" },
  ],
  learnings: "With 24 hours, I focused on hierarchy and clarity over decoration. The insight cards turned out to be the most useful part, because they translate numbers into actions. With more time I would align all time ranges, define consistent status colors, test text contrast, and design tablet and dark mode versions.",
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
    summary: "A booking website and admin dashboard that lets travelers book airport transfers and tours in Sri Lanka in a few clear steps.",
    cover: "/images/project-two/cover.webp",
  },
  {
    ...base3,
    slug: "project-three",
    title: "QuickFix",
    tag: "Dashboard · UI",
    year: "2025",
    summary: "A redesigned event ticketing dashboard that shows organizers what's selling right now, what's trending, and what needs attention.",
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