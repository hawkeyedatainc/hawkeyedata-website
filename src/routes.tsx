import type { ReactElement } from "react";
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import Training from "@/pages/Training";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";
import Guides from "@/pages/Guides";
import GuideHub from "@/pages/GuideHub";
import FreeDeck from "@/pages/FreeDeck";
import DeckThanks from "@/pages/DeckThanks";
import Privacy from "@/pages/Privacy";
import CoursePage from "@/pages/CoursePage";
import { DECKS, HUBS, hubBySlug, hubCourses } from "@/lib/guides";
import { cleanTitle, courseHref, coursePath, courseSlug, courses, detailsOf, reviewsOf } from "@/lib/catalog";

export type Route = {
  path: string;
  element: ReactElement;
  title: string;
  description: string;
  /** Structured data for search engines, written into the page head. */
  jsonLd?: object[];
  /** Kept out of search results and the sitemap. */
  noindex?: boolean;
};

export const SITE_URL = "https://hawkeyedata.ca";
const page = (path: string) => `${SITE_URL}${path}/`;
const ORG = { "@type": "Organization", name: "HawkEye Data Solutions", url: SITE_URL };

const crumbs = (...items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: page(path) })),
});

const hubRoutes: Route[] = HUBS.map((hub) => ({
  path: `/guides/${hub.slug}`,
  element: <GuideHub slug={hub.slug} />,
  title: hub.title,
  description: hub.description,
  jsonLd: [
    crumbs(["Guides", "/guides"], [hub.short, `/guides/${hub.slug}`]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: hub.title,
      description: hub.description,
      url: page(`/guides/${hub.slug}`),
      publisher: ORG,
      ...(hub.exam && {
        about: { "@type": "EducationalOccupationalCredential", name: hub.exam.name, recognizedBy: { "@type": "Organization", name: hub.exam.vendor } },
      }),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: hubCourses(hub).map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Course",
            name: c.title,
            description: c.headline,
            url: courseHref(c),
            provider: { "@type": "Organization", name: "Udemy", sameAs: "https://www.udemy.com" },
            ...(c.reviews > 0 && { aggregateRating: { "@type": "AggregateRating", ratingValue: c.rating, reviewCount: c.reviews } }),
          },
        })),
      },
    },
  ],
}));

const courseRoutes: Route[] = courses.map((c) => {
  const info = detailsOf(c);
  return {
    path: coursePath(c),
    element: <CoursePage slug={courseSlug(c)} />,
    title: `${cleanTitle(c)} | HawkEye Data`,
    description: c.headline.length > 158 ? `${c.headline.slice(0, 155).replace(/\s+\S*$/, "")}…` : c.headline,
    jsonLd: [
      crumbs(["Courses", "/courses"], [cleanTitle(c), coursePath(c)]),
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: cleanTitle(c),
        description: c.headline,
        url: page(coursePath(c)),
        image: c.thumbnail ? SITE_URL + c.thumbnail : undefined,
        inLanguage: c.language === "Hindi" ? "hi" : "en",
        provider: ORG,
        instructor: { "@type": "Person", name: "Amandeep Sawhney" },
        ...(info && { teaches: info.learn }),
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: c.duration || undefined },
        offers: { "@type": "Offer", url: courseHref(c), category: "Paid" },
        ...(c.reviews > 0 && { aggregateRating: { "@type": "AggregateRating", ratingValue: c.rating, reviewCount: c.reviews } }),
        ...(reviewsOf(c).length > 0 && {
          review: reviewsOf(c).map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
            reviewBody: r.text,
          })),
        }),
      },
    ],
  };
});

const deckRoutes: Route[] = DECKS.flatMap((deck) => {
  const hub = hubBySlug(deck.hub)!;
  return [
    {
      path: `/free/${deck.slug}`,
      element: <FreeDeck slug={deck.slug} />,
      title: `Free ${deck.name} for the ${deck.exam} exam | HawkEye Data`,
      description: `${deck.blurb} Free to download.`,
      jsonLd: [
        crumbs(["Guides", "/guides"], [hub.short, `/guides/${hub.slug}`], [deck.name, `/free/${deck.slug}`]),
        {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: deck.name,
          description: deck.blurb,
          url: page(`/free/${deck.slug}`),
          learningResourceType: "Slide deck",
          isAccessibleForFree: true,
          inLanguage: "en",
          image: deck.shots.map((s) => SITE_URL + s.src),
          author: { "@type": "Person", name: "Amandeep Sawhney" },
          publisher: ORG,
          ...(hub.exam && { teaches: hub.exam.name }),
        },
      ],
    },
    {
      path: `/free/${deck.slug}/thanks`,
      element: <DeckThanks slug={deck.slug} />,
      title: `Check your inbox | ${deck.name} | HawkEye Data`,
      description: `Your ${deck.name} is on its way.`,
      noindex: true,
    },
  ];
});

export const routes: Route[] = [
  {
    path: "/",
    element: <Home />,
    title: "HawkEye Data | Data, cloud and AI courses, training and consulting",
    description:
      "Learn data, cloud and AI with Amandeep Sawhney: Udemy courses taken by 183,000+ learners, plus corporate training and consulting from HawkEye Data Solutions.",
  },
  {
    path: "/courses",
    element: <Courses />,
    title: "Courses | HawkEye Data",
    description:
      "Every HawkEye Data course on Udemy, grouped by goal: AI at work, AWS and Azure certifications, Oracle Cloud, Power BI and Tableau, SQL and more.",
  },
  ...courseRoutes,
  {
    path: "/guides",
    element: <Guides />,
    title: "Free guides and study decks | HawkEye Data",
    description:
      "Free study decks and guides for Claude CCAO-F, AWS AIB-C01, Power BI and Databricks, each with the exam's domain weights and the course to practise with.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Free guides and study decks",
        url: page("/guides"),
        publisher: ORG,
        hasPart: HUBS.map((h) => ({ "@type": "WebPage", name: h.name, url: page(`/guides/${h.slug}`) })),
      },
    ],
  },
  ...hubRoutes,
  ...deckRoutes,
  {
    path: "/training",
    element: <Training />,
    title: "Corporate training and consulting | HawkEye Data",
    description:
      "Instructor-led data, cloud and AI training for teams, certification bootcamps, and hands-on consulting from HawkEye Data Solutions.",
  },
  {
    path: "/about",
    element: <About />,
    title: "About | HawkEye Data",
    description: "HawkEye Data Solutions is Amandeep Sawhney's data, cloud and AI education and consulting practice.",
  },
  {
    path: "/contact",
    element: <Contact />,
    title: "Contact | HawkEye Data",
    description: "Talk to HawkEye Data about corporate training, consulting or a course: learn@hawkeyedata.ca.",
  },
  {
    path: "/privacy",
    element: <Privacy />,
    title: "Privacy | HawkEye Data",
    description: "What hawkeyedata.ca collects (very little) and why: email signups through Kit, and cookie-free visit counts.",
  },
  {
    path: "*",
    element: <NotFound />,
    title: "Page not found | HawkEye Data",
    description: "This page doesn't exist. Head back to HawkEye Data's courses, training and consulting.",
  },
];
