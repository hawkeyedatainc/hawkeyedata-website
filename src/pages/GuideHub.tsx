import { Link } from "react-router-dom";
import { ArrowRight, Download, FileText } from "lucide-react";
import { SplitHeadline } from "@/components/film/SplitHeadline";
import { Rise } from "@/components/Rise";
import { CourseCard } from "@/components/CourseCard";
import { NewsletterBand } from "@/components/NewsletterBand";
import { SignupForm } from "@/components/SignupForm";
import { deckBySlug, hubBySlug, hubCourses } from "@/lib/guides";
import { newsletterReady } from "@/lib/integrations";

export default function GuideHub({ slug }: { slug: string }) {
  const hub = hubBySlug(slug)!;
  const deck = deckBySlug(hub.deck);
  const list = hubCourses(hub);
  const max = Math.max(...(hub.domains ?? []).map((d) => d.weight));

  const steps = [
    hub.guides.length > 0 || !deck
      ? { title: "Read the free guides", text: "Short PDFs that cover the ideas the exam and the job lean on most.", href: "#free-guides" }
      : null,
    deck ? { title: "Study with the free deck", text: deck.blurb, href: `/free/${deck.slug}` } : null,
    list.length > 0
      ? { title: "Practise on Udemy", text: "Check you're ready with full courses and exam-style practice tests.", href: "#courses" }
      : null,
  ].filter(Boolean) as { title: string; text: string; href: string }[];

  return (
    <>
      <section className="pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="container">
          <nav aria-label="Breadcrumb" className="hero-in text-sm text-lilac">
            <Link to="/guides" className="link-sweep hover:text-paper">
              Guides
            </Link>
            <span className="mx-2 text-lilac/50" aria-hidden>
              /
            </span>
            <span aria-current="page" className="text-paper">
              {hub.short}
            </span>
          </nav>
          <SplitHeadline
            className="mt-6 max-w-[18ch] text-[clamp(2.3rem,5.8vw,4.8rem)] font-semibold leading-[1] text-paper"
            parts={
              hub.exam?.code
                ? [{ text: `${hub.exam.code} `, className: "text-gold" }, { text: hub.name }]
                : [{ text: hub.name, className: "text-gold" }, { text: " guides" }]
            }
          />
          <p className="hero-in mt-7 max-w-[60ch] text-lg leading-relaxed text-lilac" style={{ ["--i" as string]: 1 }}>
            {hub.intro}
          </p>
          {hub.exam?.facts && (
            <ul className="hero-in mt-6 flex flex-wrap gap-2" style={{ ["--i" as string]: 2 }} aria-label="About the exam">
              {[hub.exam.vendor, ...hub.exam.facts].map((f) => (
                <li key={f} className="rounded-full bg-plum/80 px-3.5 py-1.5 text-sm text-paper">
                  {f}
                </li>
              ))}
            </ul>
          )}
          <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ ["--i" as string]: 3 }}>
            {deck && (
              <Link to={`/free/${deck.slug}`} className="btn btn-gold group">
                <Download className="h-4 w-4" aria-hidden />
                Get the free deck
              </Link>
            )}
            {list.length > 0 && (
              <a href="#courses" className="btn btn-ghost">
                See the {list.length === 1 ? "course" : "courses"}
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="curtain on-paper relative py-24 md:py-32">
        <div className="container">
          <Rise className="text-[clamp(1.8rem,3.8vw,3.2rem)] font-semibold leading-[1.05]">Your path</Rise>
          <ol className={`reveal mt-12 grid gap-px overflow-hidden rounded-[28px] bg-ink/10 ${steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {steps.map((s, i) => (
              <li key={s.title} className="deal bg-paper" style={{ ["--d" as string]: i }}>
                <a href={s.href} className="group flex h-full flex-col p-8 transition-colors hover:bg-white md:p-10">
                  <span className="font-display text-sm font-semibold text-violet tabular">0{i + 1}</span>
                  <span className="mt-4 font-display text-xl font-semibold leading-tight text-ink">{s.title}</span>
                  <span className="mt-3 leading-relaxed text-ink/70">{s.text}</span>
                  <ArrowRight
                    className="mt-auto h-5 w-5 pt-1 text-violet transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ol>

          {hub.domains && (
            <div className="mt-24 grid gap-12 md:mt-32 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Rise className="text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-[1.05]">How the exam is weighted</Rise>
                <p className="reveal mt-5 leading-relaxed text-ink/70">
                  The share of questions each domain carries in {hub.exam?.vendor}'s exam guide. Spend your time where
                  the marks are.
                </p>
              </div>
              <ul className="reveal space-y-4 lg:col-span-8">
                {hub.domains.map((d, i) => (
                  <li key={d.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2">
                    <span className="text-[0.95rem] font-semibold text-ink">
                      <span className="mr-2 text-violet tabular">{i + 1}</span>
                      {d.name}
                    </span>
                    <span className="font-display font-semibold text-ink tabular">{d.weight}%</span>
                    <span className="col-span-2 h-2.5 overflow-hidden rounded-full bg-ink/[0.07]">
                      <span
                        className="grow-bar block h-full rounded-full bg-violet"
                        style={{ width: `${(d.weight / max) * 100}%`, ["--i" as string]: i }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div id="free-guides" className="mt-24 scroll-mt-28 md:mt-32">
            <Rise className="text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-[1.05]">Free guides</Rise>
            {hub.guides.length > 0 ? (
              <ul className="reveal mt-10 grid gap-4 md:grid-cols-2">
                {hub.guides.map((g) => (
                  <li key={g.href}>
                    <a
                      href={g.href}
                      className="group flex h-full items-start gap-4 rounded-[20px] bg-white p-6 shadow-[0_1px_2px_rgb(var(--ink)/0.06),0_8px_24px_-16px_rgb(var(--ink)/0.25)]"
                    >
                      <FileText className="mt-1 h-6 w-6 shrink-0 text-violet" aria-hidden />
                      <span>
                        <span className="block font-semibold text-ink">{g.title}</span>
                        <span className="mt-1 block text-ink/70">{g.summary}</span>
                        <span className="mt-3 block text-sm text-mist">
                          {g.format}
                          {g.pages ? `, ${g.pages} pages` : ""}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="reveal mt-8 grid gap-8 rounded-[28px] bg-white p-8 shadow-[0_1px_2px_rgb(var(--ink)/0.06),0_8px_24px_-16px_rgb(var(--ink)/0.25)] md:p-10 lg:grid-cols-2 lg:items-end">
                <p className="max-w-[46ch] text-lg leading-relaxed text-ink/75">
                  Amandeep's {hub.short} PDF guides are on their way.{" "}
                  {newsletterReady()
                    ? deck
                      ? "The free study deck is ready now, and the guides will be sent by email as each one lands."
                      : "Leave your email and each one will be sent as it lands."
                    : deck
                      ? "The free study deck is ready now."
                      : `Meanwhile, the ${hub.short} courses below are the fastest way in.`}
                </p>
                <SignupForm
                  list="newsletter"
                  cta="Notify me"
                  tone="paper"
                  fallback={
                    deck ? (
                      <Link to={`/free/${deck.slug}`} className="btn btn-ink group justify-self-start">
                        <Download className="h-4 w-4" aria-hidden />
                        Get the free deck
                      </Link>
                    ) : null
                  }
                />
              </div>
            )}
          </div>

          {deck && (
            <div className="mt-24 grid items-center gap-12 md:mt-32 lg:grid-cols-12">
              <Link
                to={`/free/${deck.slug}`}
                className="reveal group relative block overflow-hidden rounded-[22px] shadow-[0_40px_80px_-40px_rgb(var(--violet)/0.6)] lg:col-span-7"
              >
                <img
                  src={deck.shots[0].src}
                  alt={deck.shots[0].alt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                />
              </Link>
              <div className="lg:col-span-5">
                <p className="reveal text-sm font-semibold uppercase tracking-wide text-violet">Free download</p>
                <Rise className="mt-3 text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-[1.05]">{deck.name}</Rise>
                <ul className="reveal mt-6 space-y-2.5 text-ink/75">
                  {deck.points.slice(0, 3).map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link to={`/free/${deck.slug}`} className="reveal btn btn-ink group mt-8">
                  Get it free
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </div>
          )}

          {list.length > 0 && (
            <div id="courses" className="mt-24 scroll-mt-28 md:mt-32">
              <Rise className="text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-[1.05]">
                Courses to practise with
              </Rise>
              <p className="reveal mt-4 max-w-[56ch] text-ink/70">
                Each opens on Udemy, where you can preview lessons before you enrol.
              </p>
              <div className="reveal mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((c, d) => (
                  <div key={c.id} className="deal" style={{ ["--d" as string]: d }}>
                    <CourseCard course={c} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <NewsletterBand />
    </>
  );
}
