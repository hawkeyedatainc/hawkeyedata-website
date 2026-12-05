import config from "@/data/integrations.json";
import { SplitHeadline } from "@/components/film/SplitHeadline";
import { EMAIL } from "@/lib/catalog";

const analytics = config.analytics.umamiWebsiteId
  ? "Umami"
  : config.analytics.cloudflareToken
    ? "Cloudflare Web Analytics"
    : null;

export default function Privacy() {
  const items = [
    {
      title: "Email signups",
      text: `When you sign up for a free deck or guide, your email address is stored with Kit, the service that sends our emails. It's used only to send what you asked for and occasional new guides and course news. Every email has a one-click unsubscribe, and we never sell or share your address.`,
    },
    {
      title: "Visit counts",
      text: analytics
        ? `We count visits with ${analytics}, which uses no cookies and stores no personal data. We see totals, such as how many people opened a page, which site sent them, and how many clicked through to a course, never who you are.`
        : "This site doesn't run analytics or set cookies.",
    },
    {
      title: "Courses",
      text: "Course links open on Udemy. Anything you do there, including buying a course, is covered by Udemy's own privacy policy.",
    },
    {
      title: "Questions or removal",
      text: `Email ${EMAIL} and we'll answer, or delete anything we hold about you.`,
    },
  ];

  return (
    <>
      <section className="pb-16 pt-36 md:pb-20 md:pt-44">
        <div className="container">
          <SplitHeadline
            className="max-w-[14ch] text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] text-paper"
            parts={[{ text: "Privacy, " }, { text: "plainly", className: "text-gold" }, { text: "." }]}
          />
          <p className="hero-in mt-7 max-w-[52ch] text-lg leading-relaxed text-lilac" style={{ ["--i" as string]: 1 }}>
            What HawkEye Data Solutions collects on hawkeyedata.ca, and why. It's short because we collect very little.
          </p>
        </div>
      </section>
      <section className="curtain on-paper py-24 md:py-32">
        <div className="container max-w-3xl space-y-12">
          {items.map((it) => (
            <div key={it.title} className="reveal">
              <h2 className="font-display text-2xl font-semibold">{it.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink/80">{it.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
