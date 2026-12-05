import courseData from "@/data/courses.json";
import reviewData from "@/data/reviews.json";
import detailData from "@/data/course-details.json";

export type Course = {
  id: number;
  title: string;
  url: string;
  headline: string;
  thumbnail: string | null;
  students: number;
  rating: number;
  reviews: number;
  duration: string;
  language: string;
  practiceTests?: boolean;
  /** Exam code when the title doesn't name it, e.g. CCAO-F. */
  exam?: string;
  /**
   * Udemy instructor referral code (Udemy: course > Promotions > Refer students). Sales through it pay the
   * instructor a much larger share than organic Udemy sales.
   */
  referralCode?: string;
};

/** A real Udemy review, as the reviewer wrote it (long ones shortened). `passed` marks reviewers who say they passed the exam. */
export type Review = { course: number; name: string; rating: number; text: string; passed?: boolean };

/** What a course page shows beyond the card: read from the course's public Udemy page (see course-details.json). */
export type CourseDetails = { learn: string[]; includes: string[]; who: string[]; content?: string };

export type Track = {
  slug: string;
  name: string;
  blurb: string;
  /** Lower-case fragments matched against the course title. First matching track wins. */
  match: string[];
  /** Highlight shown on the track and its courses, e.g. "Hot & New". */
  badge?: string;
  /** Title fragments listed first in the track, in this order; the rest follow by popularity. */
  pin?: string[];
};

// Order matters: a course lands in the first track whose keywords match its title.
export const TRACKS: Track[] = [
  {
    slug: "ai-certs",
    name: "AI Certs",
    blurb: "The newest AI certifications from Anthropic, AWS and GitHub, with realistic practice exams and study PDFs.",
    badge: "Hot & New",
    match: ["claude certified", "aib-c01", "aif-c01", "gh-300"],
    pin: ["claude certified associate", "claude certified architect", "aib-c01", "gh-300", "aif-c01"],
  },
  {
    slug: "ai",
    name: "AI at work",
    blurb: "Microsoft Copilot for analysis, data engineering and email, plus the Azure AI Fundamentals exam.",
    match: [
      "copilot",
      "chatgpt",
      "claude",
      "gemini",
      "generative",
      "genai",
      "gen ai",
      " ai ",
      "ai-",
      "ai for",
      "prompt",
      "llm",
      " agents",
    ],
  },
  {
    slug: "cloud",
    name: "Cloud certifications",
    blurb: "Pass AWS, Microsoft Azure and Oracle Cloud exams with full courses and realistic practice tests.",
    match: ["aws", "azure", "az-", "dp-900", "google cloud", "gcp", "cloud practitioner", "cloud"],
  },
  {
    slug: "analytics",
    name: "Analytics & BI",
    blurb: "Turn data into decisions with Power BI and Tableau, from first dashboard to certified analyst.",
    match: ["power bi", "pl-300", "tableau", "excel", "analyst", "analytics", "visuali", "dashboard"],
  },
  {
    slug: "engineering",
    name: "Data engineering",
    blurb: "Databricks, SQL and enterprise ETL with IBM DataStage: the pipelines every report depends on.",
    pin: ["databricks"],
    match: [
      "sql",
      "snowflake",
      "databricks",
      "fabric",
      "datastage",
      "etl",
      "informatica",
      "dbt",
      "spark",
      "warehouse",
      "lakehouse",
      "data engineer",
      "dp-",
    ],
  },
  {
    slug: "code",
    name: "Code & APIs",
    blurb: "APIs from scratch, and the programming foundations behind modern data work.",
    match: ["python", "api", "programming", "javascript"],
  },
];

const OTHER: Track = { slug: "more", name: "More courses", blurb: "Everything else in the catalogue.", match: [] };

export const reviews = reviewData as Review[];

export function trackOf(course: Course): Track {
  const title = ` ${course.title.toLowerCase()} `;
  return TRACKS.find((t) => t.match.some((m) => title.includes(m))) ?? OTHER;
}

const pinIndex = (course: Course) => {
  const title = course.title.toLowerCase();
  const i = trackOf(course).pin?.findIndex((p) => title.includes(p)) ?? -1;
  return i === -1 ? Number.MAX_SAFE_INTEGER : i;
};

/** Order inside one track: pinned courses first, then by learners. */
export function byTrackOrder(a: Course, b: Course): number {
  return pinIndex(a) - pinIndex(b) || b.students - a.students;
}

/** Order across the whole catalogue: highlighted tracks first (in their pinned order), then by learners. */
export function byFeatured(a: Course, b: Course): number {
  const hot = (c: Course) => (trackOf(c).badge ? 0 : 1);
  return hot(a) - hot(b) || (hot(a) === 0 ? pinIndex(a) - pinIndex(b) : 0) || b.students - a.students;
}

export const courses = (courseData as Course[]).slice().sort(byFeatured);

export const tracks = [...TRACKS, OTHER]
  .map((track) => ({
    ...track,
    courses: courses.filter((c) => trackOf(c).slug === track.slug).sort(byTrackOrder),
  }))
  .filter((t) => t.courses.length > 0);

/** Exam codes a course prepares for, e.g. PL-300, AZ-900, CLF-C02, CCAO-F. */
export function examCodes(course: Course): string[] {
  return [...new Set(`${course.title} ${course.exam ?? ""}`.toUpperCase().match(/\b(?:[A-Z]{2,3}-\d{3}|[A-Z]{3}-C\d{2}|[A-Z]{4}-F)\b/g) ?? [])];
}

export const totals = {
  courses: courses.length,
  students: courses.reduce((n, c) => n + c.students, 0),
  reviews: courses.reduce((n, c) => n + c.reviews, 0),
};

// Profile-level figures as Udemy's instructor panel shows them (read 2026-12-05). The per-course sums above can lag behind.
export const PROFILE = {
  name: "Amandeep Sawhney",
  udemyUrl: "https://www.udemy.com/user/amandeep-singh-sawhney/",
  learners: 188_721,
  reviews: 26_425,
  /** Instructor rating on Udemy. */
  rating: 4.5,
  /** Courses published on Udemy. The catalogue below lists the ones added to this site so far. */
  courses: 30,
};

const STOP = new Set(["in", "for", "the", "and", "a", "of", "to"]);

/** Readable, stable address for a course page, e.g. /courses/pl-300-microsoft-power-bi-data-analyst-practice-tests/. */
export function courseSlug(course: Course): string {
  const words = course.title
    .toLowerCase()
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\b20\d\d\b/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .split("-")
    .filter(Boolean)
    .slice(0, 9);
  while (words.length > 1 && STOP.has(words[words.length - 1])) words.pop();
  return words.join("-");
}

export const coursePath = (course: Course) => `/courses/${courseSlug(course)}`;

const details = detailData as unknown as Record<string, CourseDetails>;
export const detailsOf = (course: Course): CourseDetails | undefined => details[String(course.id)];
export const reviewsOf = (course: Course) => reviews.filter((r) => r.course === course.id);

/** The link a course card opens: the Udemy page, with the instructor referral code when there is one. */
export function courseHref(course: Course): string {
  if (!course.referralCode) return course.url;
  const url = new URL(course.url);
  url.searchParams.set("referralCode", course.referralCode);
  return url.toString();
}

export const EMAIL = "learn@hawkeyedata.ca";

export const fmt = (n: number) => new Intl.NumberFormat("en-US").format(n);
export const compact = (n: number) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 0 }).format(n);

/** A course title without Udemy's bracketed tags, e.g. "[NEW] ". */
export const cleanTitle = (course: Course) => course.title.replace(/^(\[[^\]]*\]\s*)+/, "");
