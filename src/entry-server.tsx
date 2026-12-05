import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export { routes, SITE_URL } from "./routes";
export { HUBS, DECKS, hubCourses } from "./lib/guides";
export { courses, courseHref, PROFILE, tracks } from "./lib/catalog";
export { default as integrations } from "./data/integrations.json";
export { default as youtube } from "./data/youtube.json";

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
