import { Link } from "react-router-dom";
import { ArrowRight, Download, FileText } from "lucide-react";
import { SplitHeadline } from "@/components/film/SplitHeadline";
import { Rise } from "@/components/Rise";
import { NewsletterBand } from "@/components/NewsletterBand";
import { releasePointer, trackPointer } from "@/lib/pointer";
import { GROUPS, HUBS, hubCourses } from "@/lib/guides";

export default function Guides() {
  return (
    <>
      <section className="pb-16 pt-36 md:pb-24 md:pt-44">
        <div className="container">
          <SplitHeadline
            className="max-w-[15ch] text-[clamp(2.5rem,6.4vw,5.4rem)] font-semibold leading-[0.98] text-paper"
            parts={[{ text: "Free guides to get you " }, { text: "certified", className: "text-gold" }, { text: "." }]}
          />
          <p className="hero-in mt-7 max-w-[58ch] text-lg leading-relaxed text-lilac" style={{ ["--i" as string]: 1 }}>
            Pick your exam or tool. Each guide gathers what's free (study decks and PDF guides), how the exam is
            weighted, and the course to practise with when you're ready.
          </p>
        </div>
      </section>

      <section className="curtain on-paper relative pb-28 pt-20 md:pt-28">
        <div className="container grid gap-x-5 gap-y-20 md:grid-cols-2 md:gap-y-28">
          {GROUPS.map((group) => {
            const hubs = HUBS.filter((h) => h.group === group);
            if (hubs.length === 0) return null;
            return (
              <div key={group} className={hubs.length > 1 ? "md:col-span-2" : ""}>
                <Rise className="text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-[1.05]">{group}</Rise>
                <div className={`reveal mt-10 grid gap-5 ${hubs.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {hubs.map((hub, i) => {
                    const count = hubCourses(hub).length;
                    return (
                      <Link
                        key={hub.slug}
                        to={`/guides/${hub.slug}`}
                        onPointerMove={(e) => trackPointer(e, 3)}
                        onPointerLeave={releasePointer}
                        className="deal tilt group relative flex flex-col rounded-[22px] bg-white p-7 shadow-[0_1px_2px_rgb(var(--ink)/0.06),0_8px_24px_-16px_rgb(var(--ink)/0.25)] hover:shadow-[0_2px_4px_rgb(var(--ink)/0.06),0_30px_50px_-28px_rgb(var(--violet)/0.55)] md:p-9"
                        style={{ ["--d" as string]: i }}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          {hub.exam?.code && (
                            <span className="rounded-md bg-violet/10 px-2 py-1 text-xs font-semibold text-violet tabular">
                              {hub.exam.code}
                            </span>
                          )}
                          {hub.exam && <span className="text-sm text-mist">{hub.exam.vendor}</span>}
                        </div>
                        <h3 className="mt-5 font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold leading-[1.1] text-ink">
                          {hub.name}
                        </h3>
                        <p className="mt-3 max-w-[52ch] leading-relaxed text-ink/70">{hub.intro}</p>
                        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink/80">
                          {hub.deck && (
                            <li className="inline-flex items-center gap-1.5">
                              <Download className="h-4 w-4 text-violet" aria-hidden /> Free study deck
                            </li>
                          )}
                          {hub.guides.length > 0 && (
                            <li className="inline-flex items-center gap-1.5">
                              <FileText className="h-4 w-4 text-violet" aria-hidden /> {hub.guides.length} free{" "}
                              {hub.guides.length === 1 ? "guide" : "guides"}
                            </li>
                          )}
                          {count > 0 && (
                            <li className="tabular">
                              {count} {count === 1 ? "course" : "courses"}
                            </li>
                          )}
                        </ul>
                        <span className="mt-8 inline-flex items-center gap-2 font-semibold text-violet">
                          Open the guide
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <NewsletterBand />
    </>
  );
}
