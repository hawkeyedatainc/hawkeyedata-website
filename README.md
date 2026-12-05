# hawkeyedata.ca

The HawkEye Data Solutions website: Amandeep Sawhney's courses, corporate training and consulting.

Vite + React + TypeScript + Tailwind. Every route is pre-rendered to static HTML at build time and hydrated in the browser, so it's served as a static site from GitHub Pages.

## Develop

```sh
npm ci
npm run dev      # http://localhost:8080
npm run build    # type-check, build, pre-render every route into dist/
npm run preview  # serve dist/
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`. It lints, builds and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves at hawkeyedata.ca (`public/CNAME`). Pull requests run the same build without publishing.

## Courses

The catalogue is `src/data/courses.json`, and thumbnails are self-hosted in `public/courses/<id>.jpg`. The site never calls Udemy at runtime.

- **Add or edit a course by hand:** edit the JSON and set `thumbnail` to the course's Udemy image URL, then run `node scripts/fetch-thumbnails.mjs` to download it into `public/courses`.
- **Refresh everything from Udemy:** run `npx playwright install chromium && npm run sync:courses` on your own computer. It opens a browser window, because Udemy blocks headless browsers and cloud servers, including GitHub Actions.

Courses are grouped into tracks by keywords in their titles (`TRACKS` in `src/lib/catalog.ts`). A new track or keyword is a one-line change.

Student reviews go in `src/data/reviews.json` as `{ course, name, text }`, using real reviews only. The home page's review section stays hidden until there are at least three.

## Design

`PRODUCT.md` holds the product brief used with the Impeccable design skill. The hawk mark in `src/components/hawk-paths.ts` is traced from the original logo artwork, so it can animate and scale cleanly.

## Motion

On a desktop with a mouse, the home hero is a pinned WebGL scene (`src/components/film/`): the hawk assembles from points of light and scrolling flies the camera through it. Phones, touch devices and visitors who ask for reduced motion get the drawn SVG hawk and no pinned scene. The smaller effects (headings that rise in, dealt and tilting course cards, magnetic buttons, the page wipe) are CSS classes in `src/index.css`, and all of them switch off under `prefers-reduced-motion`.

## Guides, free decks and email signups

- **Guide pages** (`/guides` and `/guides/<topic>`) and **free deck pages** (`/free/<deck>`) are defined in `src/lib/guides.ts`. Add a free PDF by putting it in `public/guides/` and listing it in its topic's `guides` array.
- **Email signups go to Kit.** In Kit, make one form per list (a general newsletter, plus one per deck with the deck link in its incentive email), choose *Embed > HTML*, and paste each form's `action="https://app.kit.com/forms/…/subscriptions"` address into `src/data/integrations.json`. In each deck form's settings, send people to `https://hawkeyedata.ca/free/<deck>/thanks/` after they subscribe. While an address is empty, the matching deck is a direct download and the signup box is hidden.
- **Analytics** is cookie-free and off until an ID is set in `src/data/integrations.json` (`umamiWebsiteId` for Umami Cloud, or `cloudflareToken` for Cloudflare Web Analytics). With Umami, every click to Udemy is recorded as a "Udemy click" event with the page it came from, and signups as "Signup".
- **YouTube short links** are listed in `src/data/youtube.json`. `hawkeyedata.ca/yt/<slug>` forwards to its page tagged `utm_source=youtube`; add `?v=<anything>` to tell videos apart.
- **Udemy referral links:** set `referralCode` on a course in `src/data/courses.json` (Udemy: the course's Promotions page, "Refer students") and every link to it on the site uses it.
- The build also writes `sitemap.xml` and `llms.txt` (a plain-text map of the site for AI assistants). `public/robots.txt` welcomes search engines and AI search bots.
