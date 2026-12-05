import { type Course, courses } from "@/lib/catalog";

/** A free PDF or article. Put PDFs in public/guides/<file> and list them on their hub. */
export type Guide = {
  title: string;
  summary: string;
  /** Path under the site, e.g. /guides/files/pl-300-dax-cheat-sheet.pdf */
  href: string;
  format: "PDF" | "Article";
  pages?: number;
};

/** A free study deck given in exchange for an email (see integrations.json). */
export type Deck = {
  slug: string;
  hub: string;
  name: string;
  exam: string;
  file: string;
  size: string;
  blurb: string;
  points: string[];
  shots: { src: string; alt: string }[];
};

export type Hub = {
  slug: string;
  group: "AI certifications" | "Analytics & BI" | "Data engineering";
  name: string;
  /** Short label for chips and the guides index. */
  short: string;
  exam?: { code?: string; name: string; vendor: string; facts?: string[] };
  title: string;
  description: string;
  intro: string;
  /** Exam domains with their weight in the official exam guide. */
  domains?: { name: string; weight: number }[];
  /** Lower-case title fragments of the matching Udemy courses, in display order. */
  courseMatch: string[];
  deck?: string;
  guides: Guide[];
};

export const DECKS: Deck[] = [
  {
    slug: "ccao-f-study-deck",
    hub: "ccao-f",
    name: "CCAO-F Study Deck",
    exam: "CCAO-F",
    file: "/free/files/ccao-f-study-deck.zip",
    size: "650 KB",
    blurb:
      "The full deck Amandeep teaches the Claude Certified Associate: Foundations exam from: 168 slides that move one idea at a time.",
    points: [
      "168 slides: foundations, all 7 exam domains, exam-day prep and a Claude Code bonus",
      "Hands-on labs you can type into, like a token counter",
      "One running example company, so every idea has a real job to do",
      "Built-in glossary, presenter notes, drawing and a whiteboard",
      "Runs offline in any browser. Unzip and open index.html",
    ],
    shots: [
      { src: "/free/img/ccao-f-cover.webp", alt: "Cover slide: Claude Certified Associate Foundations, with the seven exam domains as weighted bars" },
      { src: "/free/img/ccao-f-token-lab.webp", alt: "Token lab slide: a sentence split into coloured tokens, with character, word and token counts" },
    ],
  },
  {
    slug: "aib-c01-study-deck",
    hub: "aib-c01",
    name: "AIB-C01 Study Deck",
    exam: "AIB-C01",
    file: "/free/files/aib-c01-study-deck.zip",
    size: "330 KB",
    blurb:
      "Every AWS Certified AI Business Strategist idea as a picture you can watch move. Four domains, one running example company, no technical background needed.",
    points: [
      "All 4 exam domains, drawn as charts and diagrams that build step by step",
      "One running example company, Tallgrass Market, from first idea to rollout",
      "Plain wording for business readers: no code, no AWS console",
      "Presenter notes, drawing and a whiteboard for your own notes",
      "Runs offline in any browser. Unzip and open index.html",
    ],
    shots: [
      { src: "/free/img/aib-c01-cover.webp", alt: "Cover slide: AWS Certified AI Business Strategist, with the four exam domains as weighted bars" },
      { src: "/free/img/aib-c01-mistakes.webp", alt: "Slide: a fraud model's caught, missed and false-alarm counts, explaining two kinds of mistake" },
    ],
  },
];

export const HUBS: Hub[] = [
  {
    slug: "ccao-f",
    group: "AI certifications",
    name: "Claude Certified Associate: Foundations",
    short: "Claude CCAO-F",
    exam: {
      code: "CCAO-F",
      name: "Claude Certified Associate: Foundations",
      vendor: "Anthropic",
      facts: ["60 questions", "7 domains", "For people who use Claude at work"],
    },
    title: "CCAO-F free study guide and deck | Claude Certified Associate | HawkEye Data",
    description:
      "Prepare for Anthropic's Claude Certified Associate: Foundations (CCAO-F) exam: the 7 exam domains and their weights, a free 168-slide study deck, and practice exams.",
    intro:
      "Anthropic's first associate exam checks that you can use Claude well at work, judge what it gives you, and know when to hand a job to someone else. Start free with the study deck, then test yourself with practice exams.",
    domains: [
      { name: "Prompting and task execution", weight: 14 },
      { name: "Output evaluation and validation", weight: 21 },
      { name: "Product and model selection", weight: 12 },
      { name: "Workflow integration and solution design", weight: 16 },
      { name: "Configuration and knowledge management", weight: 12 },
      { name: "Governance, risk and responsible use", weight: 15 },
      { name: "Troubleshooting and optimization", weight: 10 },
    ],
    courseMatch: ["claude certified associate", "claude certified architect"],
    deck: "ccao-f-study-deck",
    guides: [],
  },
  {
    slug: "aib-c01",
    group: "AI certifications",
    name: "AWS Certified AI Business Strategist",
    short: "AWS AIB-C01",
    exam: {
      code: "AIB-C01",
      name: "AWS Certified AI Business Strategist",
      vendor: "Amazon Web Services",
      facts: ["85 questions", "170 minutes", "No coding required"],
    },
    title: "AIB-C01 free study guide and deck | AWS AI Business Strategist | HawkEye Data",
    description:
      "Prepare for the AWS Certified AI Business Strategist (AIB-C01) exam: the 4 domains and their weights, a free animated study deck, and practice exams.",
    intro:
      "AWS's exam for the people who decide where AI goes in a business: product and program managers, consultants, analysts and leaders. It tests judgement, not code. Start free with the study deck, then practise.",
    domains: [
      { name: "AI fundamentals and literacy", weight: 24 },
      { name: "AI strategy and business value creation", weight: 28 },
      { name: "AI governance and responsible AI leadership", weight: 24 },
      { name: "Business readiness, leadership and AI transformation", weight: 24 },
    ],
    courseMatch: ["aib-c01", "aif-c01"],
    deck: "aib-c01-study-deck",
    guides: [],
  },
  {
    slug: "power-bi",
    group: "Analytics & BI",
    name: "Power BI",
    short: "Power BI",
    exam: { code: "PL-300", name: "Microsoft Power BI Data Analyst", vendor: "Microsoft" },
    title: "Learn Power BI free: guides, PL-300 prep and courses | HawkEye Data",
    description:
      "Free Power BI guides from Amandeep Sawhney, plus a path from your first Power BI Desktop report to the PL-300 Power BI Data Analyst certification.",
    intro:
      "From your first report in Power BI Desktop to the PL-300 Data Analyst certification. Start with the free guides, build with the bootcamp, then prove it with the exam.",
    courseMatch: ["power bi desktop", "pl-300: microsoft power bi data analyst associate", "pl-300: microsoft power bi data analyst practice"],
    guides: [],
  },
  {
    slug: "databricks",
    group: "Data engineering",
    name: "Databricks",
    short: "Databricks",
    exam: { name: "Databricks Certified Data Engineer Associate", vendor: "Databricks" },
    title: "Databricks Data Engineer Associate: free guides and practice | HawkEye Data",
    description:
      "Free Databricks guides and practice exams for the Databricks Certified Data Engineer Associate certification, from Amandeep Sawhney.",
    intro:
      "The lakehouse is where modern data engineering happens. Start with the free guides, then check you're ready for the Databricks Certified Data Engineer Associate exam with full-length practice tests.",
    courseMatch: ["databricks", "sql bootcamp"],
    guides: [],
  },
];

export const GROUPS = ["AI certifications", "Analytics & BI", "Data engineering"] as const;

export function hubCourses(hub: Hub): Course[] {
  const found: Course[] = [];
  for (const m of hub.courseMatch) {
    for (const c of courses) {
      if (c.title.toLowerCase().includes(m) && !found.includes(c)) found.push(c);
    }
  }
  return found;
}

export const deckBySlug = (slug?: string) => DECKS.find((d) => d.slug === slug);
export const hubBySlug = (slug?: string) => HUBS.find((h) => h.slug === slug);

/** The free guide hub that covers a course, if any. */
export const hubForCourse = (course: Course) => HUBS.find((h) => hubCourses(h).some((c) => c.id === course.id));
