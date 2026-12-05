import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { SplitHeadline } from "@/components/film/SplitHeadline";
import { Rise } from "@/components/Rise";
import { CourseCard } from "@/components/CourseCard";
import { SignupForm } from "@/components/SignupForm";
import { deckBySlug, hubBySlug, hubCourses } from "@/lib/guides";
import { track } from "@/lib/integrations";

export function DirectDownload({ slug, label = "Download free" }: { slug: string; label?: string }) {
  const deck = deckBySlug(slug)!;
  return (
    <a
      href={deck.file}
      download
      className="btn btn-gold group"
      onClick={() => track("Deck download", { deck: deck.slug })}
    >
      <Download className="h-4 w-4" aria-hidden />
      {label} <span className="font-normal opacity-70">(ZIP, {deck.size})</span>
    </a>
  );
}

export default function FreeDeck({ slug }: { slug: string }) {
  const deck = deckBySlug(slug)!;
  const hub = hubBySlug(deck.hub)!;
  const list = hubCourses(hub).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pb-28 pt-32 md:pb-32 md:pt-40">
        <div className="container grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="hero-in text-sm font-semibold uppercase tracking-wide text-gold">Free study deck</p>
            <SplitHeadline
              className="mt-4 max-w-[14ch] text-[clamp(2.3rem,5.6vw,4.6rem)] font-semibold leading-[1] text-paper"
              parts={[{ text: `${deck.exam} `, className: "text-gold" }, { text: "study deck, free." }]}
            />
            <p className="hero-in mt-6 max-w-[52ch] text-lg leading-relaxed text-lilac" style={{ ["--i" as string]: 1 }}>
              {deck.blurb}
            </p>
            <div className="hero-in mt-9 max-w-[520px]" style={{ ["--i" as string]: 2 }}>
              <SignupForm list={deck.slug} cta="Email me the deck" fallback={<DirectDownload slug={deck.slug} />} />
            </div>
          </div>
          <div className="relative lg:col-span-6" aria-hidden={false}>
            <div className="hero-in relative" style={{ ["--i" as string]: 2 }}>
              <img
                src={deck.shots[1].src}
                alt={deck.shots[1].alt}
                width={1200}
                height={675}
                decoding="async"
                className="absolute -bottom-10 -right-4 w-[78%] rotate-[3deg] rounded-[16px] opacity-90 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)] md:-right-8"
              />
              <img
                src={deck.shots[0].src}
                alt={deck.shots[0].alt}
                width={1200}
                height={675}
                {...{ fetchpriority: "high" }}
                decoding="async"
                className="relative w-[88%] -rotate-[2deg] rounded-[16px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="curtain on-paper relative py-24 md:py-32">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Rise className="text-[clamp(1.8rem,3.8vw,3.2rem)] font-semibold leading-[1.05]">What's inside</Rise>
            <p className="reveal mt-5 text-ink/70">
              Part of the{" "}
              <Link to={`/guides/${hub.slug}`} className="font-semibold text-violet underline">
                {hub.short} guide
              </Link>
              .
            </p>
          </div>
          <ul className="reveal space-y-5 lg:col-span-7">
            {deck.points.map((p, i) => (
              <li key={p} className="flex gap-5 border-b border-ink/10 pb-5 text-lg leading-relaxed text-ink/80">
                <span className="font-display text-sm font-semibold leading-[1.9] text-violet tabular">0{i + 1}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {list.length > 0 && (
          <div className="container mt-24 md:mt-32">
            <Rise className="text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-[1.05]">Then test yourself</Rise>
            <p className="reveal mt-4 max-w-[56ch] text-ink/70">
              When the deck makes sense, practise under exam conditions. Each opens on Udemy.
            </p>
            <div className="reveal mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((c, d) => (
                <div key={c.id} className="deal" style={{ ["--d" as string]: d }}>
                  <CourseCard course={c} />
                </div>
              ))}
            </div>
            <Link to={`/guides/${hub.slug}`} className="group mt-10 inline-flex items-center gap-2 font-semibold text-violet">
              The full {hub.short} guide
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
