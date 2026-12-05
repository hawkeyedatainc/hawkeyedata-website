import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Hawk } from "./Hawk";
import { CopyEmail } from "./CopyEmail";
import { PROFILE, fmt, tracks } from "@/lib/catalog";
import { HUBS } from "@/lib/guides";
import { Rise } from "./Rise";

const columns: { title: string; links: [string, string][] }[] = [
  { title: "Courses", links: [["All courses", "/courses"], ...tracks.map((t) => [t.name, `/courses/?track=${t.slug}`] as [string, string])] },
  { title: "Free guides", links: [["All guides", "/guides"], ...HUBS.map((h) => [h.short, `/guides/${h.slug}`] as [string, string])] },
  {
    title: "Company",
    links: [
      ["Training & consulting", "/training"],
      ["About", "/about"],
      ["Contact", "/contact"],
    ],
  },
];

export function SiteFooter() {
  // The contact page already leads with the email.
  const showCta = useLocation().pathname.replace(/\/$/, "") !== "/contact";
  return (
    <footer className="relative overflow-hidden bg-night pt-24 text-lilac md:pt-32">
      <Hawk className="pointer-events-none absolute -bottom-[12%] -right-[8%] w-[70vw] max-w-[900px] text-violet/40" />
      <div className="container relative">
        {showCta && (
          <>
            <Rise className="max-w-[16ch] text-[clamp(2.1rem,5.4vw,4.6rem)] font-semibold leading-[1.02] text-paper">Let's make your data make sense.</Rise>
            <div className="reveal mt-10" style={{ ["--i" as string]: 1 }}>
              <CopyEmail large />
            </div>
          </>
        )}

        <div className={`${showCta ? "mt-24" : ""} grid gap-12 border-t border-lilac/10 py-14 text-sm sm:grid-cols-2 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-gold">
              <Hawk className="h-8 w-auto" />
              <span className="font-display font-semibold text-paper">HawkEye Data Solutions</span>
            </div>
            <p className="mt-5 max-w-[34ch] leading-relaxed">
              Data, cloud and AI courses by Amandeep Sawhney, taken by {fmt(PROFILE.learners)} learners on Udemy.
            </p>
            <a
              className="group mt-5 inline-flex items-center gap-1.5 font-semibold text-paper"
              href={PROFILE.udemyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Amandeep on Udemy
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          {columns.map((col, i) => (
            <nav key={col.title} aria-label={col.title} className={`lg:col-span-2 ${i === 0 ? "lg:col-start-7" : ""}`}>
              <h2 className="font-display text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-paper">{col.title}</h2>
              <ul className="mt-5 space-y-3">
                {col.links.map(([label, to]) => (
                  <li key={to}>
                    <Link className="link-sweep hover:text-paper" to={to}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="border-t border-lilac/10 py-8 text-xs text-lilac/70">
          © {new Date().getFullYear()} HawkEye Data Solutions.{" "}
          <Link to="/privacy" className="ml-3 hover:text-paper">
            Privacy
          </Link>
        </p>
      </div>
    </footer>
  );
}
