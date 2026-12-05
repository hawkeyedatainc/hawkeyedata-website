// Writes a real HTML file per route so search engines and link previews see content,
// and GitHub Pages serves deep links without the SPA 404 trick.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const dist = path.resolve("dist");
const { render, routes, SITE_URL, HUBS, DECKS, courseHref, PROFILE, tracks, integrations, youtube } = await import(pathToFileURL(path.resolve("dist-ssr/entry-server.js")).href);
const template = await readFile(path.join(dist, "index.html"), "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HawkEye Data Solutions",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo.png`,
  email: "learn@hawkeyedata.ca",
  founder: {
    "@type": "Person",
    name: "Amandeep Sawhney",
    sameAs: ["https://www.udemy.com/user/amandeep-singh-sawhney/"],
  },
};

// Cookie-free analytics, only when an ID is set in src/data/integrations.json.
function analyticsTags() {
  const { umamiWebsiteId, cloudflareToken } = integrations.analytics;
  const tags = [];
  if (umamiWebsiteId)
    tags.push(`<script defer src="https://cloud.umami.is/script.js" data-website-id="${esc(umamiWebsiteId)}" data-domains="hawkeyedata.ca"></script>`);
  if (cloudflareToken)
    tags.push(`<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: cloudflareToken, spa: true })}'></script>`);
  return tags;
}

// Keeps a "</script>" inside JSON from closing the tag early.
const ldJson = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

function head(route, url) {
  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="HawkEye Data" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:image" content="${SITE_URL}/brand/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (url) tags.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`);
  if (!url || route.noindex) tags.push(`<meta name="robots" content="noindex" />`);
  if (route.path === "/") tags.push(ldJson(orgJsonLd));
  for (const obj of route.jsonLd ?? []) tags.push(ldJson(obj));
  tags.push(...analyticsTags());
  return tags.join("\n    ");
}

const pages = [];
for (const route of routes) {
  const notFound = route.path === "*";
  const url = notFound ? null : SITE_URL + (route.path === "/" ? "/" : `${route.path}/`);
  const html = template
    .replace("<!--head-->", head(route, url))
    .replace("<!--app-->", render(notFound ? "/404" : url.slice(SITE_URL.length)));
  const file = notFound ? "404.html" : path.join(route.path.slice(1), "index.html");
  await mkdir(path.dirname(path.join(dist, file)), { recursive: true });
  await writeFile(path.join(dist, file), html);
  if (url && !route.noindex) pages.push(url);
  console.log(`prerendered ${route.path} -> ${file}`);
}

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);
// Short links for YouTube descriptions: /yt/<slug> lands on a page tagged with where the visitor came from.
// Add ?v=<video id> to tell videos apart, e.g. hawkeyedata.ca/yt/ccao-f?v=intro.
for (const { slug, to } of youtube) {
  const dest = `${to}?utm_source=youtube&utm_medium=video&utm_campaign=${encodeURIComponent(slug)}`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>HawkEye Data</title>
<meta name="robots" content="noindex" />
<link rel="canonical" href="${SITE_URL}${to}" />
<meta http-equiv="refresh" content="0; url=${esc(dest)}" />
<script>
  var v = new URLSearchParams(location.search).get("v");
  location.replace(${JSON.stringify(dest)} + (v ? "&utm_content=" + encodeURIComponent(v) : ""));
</script>
</head>
<body><a href="${esc(dest)}">Continue to hawkeyedata.ca</a></body>
</html>
`;
  await mkdir(path.join(dist, "yt", slug), { recursive: true });
  await writeFile(path.join(dist, "yt", slug, "index.html"), html);
  console.log(`short link /yt/${slug} -> ${to}`);
}

// A plain-text map of the site for AI assistants and answer engines (llmstxt.org).
const md = (s) => s.replace(/[[\]]/g, "");
const llms = [
  "# HawkEye Data",
  "",
  `> HawkEye Data Solutions is Amandeep Sawhney's data, cloud and AI education company. Amandeep teaches certification and job-skills courses on Udemy (${PROFILE.learners.toLocaleString("en-US")} learners, ${PROFILE.reviews.toLocaleString("en-US")} reviews), gives away free study decks and guides, and offers corporate training and consulting. Contact: learn@hawkeyedata.ca.`,
  "",
  "## Free guides and study decks",
  "",
  ...HUBS.map((h) => `- [${md(h.name)}${h.exam?.code ? ` (${h.exam.code})` : ""}](${SITE_URL}/guides/${h.slug}/): ${h.description}`),
  ...DECKS.map((d) => `- [Free ${md(d.name)}](${SITE_URL}/free/${d.slug}/): ${d.blurb}`),
  "",
  ...tracks.flatMap((t) => [
    `## Courses: ${t.name}`,
    "",
    ...t.courses.map((c) => `- [${md(c.title)}](${courseHref(c)}): ${c.headline}`),
    "",
  ]),
  "## Company",
  "",
  `- [All courses](${SITE_URL}/courses/): every course, grouped by goal`,
  `- [Corporate training and consulting](${SITE_URL}/training/)`,
  `- [About](${SITE_URL}/about/)`,
  `- [Contact](${SITE_URL}/contact/)`,
  "",
].join("\n");
await writeFile(path.join(dist, "llms.txt"), llms);

await rm("dist-ssr", { recursive: true, force: true });
