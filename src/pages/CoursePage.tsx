import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Clock, Download, ListChecks, Star, Users } from "lucide-react";
import { SplitHeadline } from "@/components/film/SplitHeadline";
import { Rise } from "@/components/Rise";
import { CourseCard } from "@/components/CourseCard";
import { HotBadge } from "@/components/HotBadge";
import { ReviewCard } from "@/components/Reviews";
import {
  type Course,
  compact,
  courseHref,
  courseSlug,
  cleanTitle,
  detailsOf,
  examCodes,
  fmt,
  reviewsOf,
  trackOf,
  tracks,
} from "@/lib/catalog";
import { deckBySlug, hubForCourse } from "@/lib/guides";
import { releasePointer, trackPointer } from "@/lib/pointer";

export const courseBySlug = (slug: string, list: Course[]) => list.find((c) => courseSlug(c) === slug);

function Enroll({ course, size = "lg" }: { course: Course; size?: "lg" | "sm" }) {
  return (
    <a
      href={courseHref(course)}
      data-course={course.id}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-gold group ${size === "sm" ? "px-5 py-2.5 text-sm" : ""}`}
    >
      Enroll on Udemy
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden
      />
      <span className="sr-only">(opens Udemy in a new tab)</span>
    </a>
  );
}

/** The bar that keeps "Enroll" in reach once the page's own button has scrolled away. */
function StickyEnroll({ course, watch }: { course: Course; watch: React.RefObject<HTMLElement> }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = watch.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShown(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [watch]);

  return (
    <div
      className={`sticky-enroll fixed inset-x-0 bottom-0 z-40 px-3 pb-3 md:px-6 md:pb-5 ${shown ? "is-shown" : ""}`}
    >
      <div className="mx-auto flex max-w-[860px] items-center gap-4 rounded-[22px] bg-night/95 py-2.5 pl-5 pr-2.5 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.7)] ring-1 ring-lilac/15 backdrop-blur-md">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-paper">{cleanTitle(course)}</p>
          {course.rating > 0 && (
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-lilac tabular">
              <Star className="h-3 w-3 fill-gold text-gold" aria-hidden />
              {course.rating.toFixed(1)}
              <span aria-hidden>·</span>
              {compact(course.students)} learners
            </p>
          )}
        </div>
        <Enroll course={course} size="sm" />
      </div>
    </div>
  );
}

export default function CoursePage({ slug }: { slug: string }) {
  const all = tracks.flatMap((t) => t.courses);
  const course = courseBySlug(slug, all)!;
  const track = trackOf(course);
  const info = detailsOf(course);
  const said = reviewsOf(course);
  const codes = examCodes(course);
  const hub = hubForCourse(course);
  const deck = deckBySlug(hub?.deck);
  const related = (tracks.find((t) => t.slug === track.slug)?.courses ?? []).filter((c) => c.id !== course.id).slice(0, 3);
  const heroCta = useRef<HTMLDivElement>(null);

  const facts = [
    course.rating > 0 && {
      icon: Star,
      strong: course.rating.toFixed(1),
      text: `from ${fmt(course.reviews)} ${course.reviews === 1 ? "rating" : "ratings"}`,
    },
    course.students > 0 && { icon: Users, strong: fmt(course.students), text: course.students === 1 ? "learner" : "learners" },
    (info?.content || course.duration) && {
      icon: Clock,
      strong: info?.content ? info.content.split(" • ").at(-1)! : course.duration,
      text: info?.content ? info.content.split(" • ").slice(0, 2).join(", ") : "of video",
    },
    course.practiceTests &&
      info?.includes.find((i) => /practice test/.test(i)) && {
        icon: ListChecks,
        strong: info.includes.find((i) => /practice test/.test(i))!.split(" ")[0],
        text: "full practice exams with explanations",
      },
  ].filter(Boolean) as { icon: typeof Star; strong: string; text: string }[];

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="container grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="hero-in text-sm text-lilac">
              <Link to="/courses" className="link-sweep hover:text-paper">
                Courses
              </Link>
              <span className="mx-2 text-lilac/50" aria-hidden>
                /
              </span>
              <Link to={`/courses/?track=${track.slug}`} className="link-sweep hover:text-paper">
                {track.name}
              </Link>
            </nav>
            {(track.badge || codes.length > 0) && (
              <div className="hero-in mt-6 flex flex-wrap items-center gap-2" style={{ ["--i" as string]: 1 }}>
                {track.badge && <HotBadge label={track.badge} />}
                {codes.map((c) => (
                  <span key={c} className="rounded-md bg-gold/15 px-2 py-0.5 text-xs font-semibold text-gold tabular">
                    {c}
                  </span>
                ))}
              </div>
            )}
            <SplitHeadline
              className="mt-5 max-w-[22ch] text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.04] text-paper"
              parts={[{ text: cleanTitle(course) }]}
            />
            <p className="hero-in mt-6 max-w-[58ch] text-lg leading-relaxed text-lilac" style={{ ["--i" as string]: 3 }}>
              {course.headline.replace(/^(\[[^\]]*\]\s*)+/, "")}
            </p>
            <div ref={heroCta} className="hero-in mt-9 flex flex-wrap items-center gap-3" style={{ ["--i" as string]: 4 }}>
              <Enroll course={course} />
              {deck && (
                <Link to={`/free/${deck.slug}`} className="btn btn-ghost group">
                  <Download className="h-4 w-4" aria-hidden />
                  Free {deck.name}
                </Link>
              )}
            </div>
            <p className="hero-in mt-4 text-sm text-lilac/80" style={{ ["--i" as string]: 5 }}>
              Taught by Amandeep Sawhney. You enrol on Udemy, where the course lives.
            </p>
          </div>

          <div className="hero-in lg:col-span-5" style={{ ["--i" as string]: 2 }}>
            <div
              onPointerMove={trackPointer}
              onPointerLeave={releasePointer}
              className="tilt overflow-hidden rounded-[26px] bg-plum p-2.5 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]"
            >
              {course.thumbnail && (
                <img
                  src={course.thumbnail}
                  alt=""
                  width={750}
                  height={422}
                  fetchPriority="high"
                  className="aspect-video w-full rounded-[18px] object-cover"
                />
              )}
            </div>
          </div>
        </div>

        {facts.length > 0 && (
          <div className="container mt-16 md:mt-20">
            <dl className={`hero-in grid gap-px overflow-hidden rounded-[22px] bg-lilac/10 sm:grid-cols-2 ${["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"][facts.length]}`} style={{ ["--i" as string]: 6 }}>
              {facts.map(({ icon: Icon, strong, text }) => (
                <div key={text} className="flex items-start gap-3.5 bg-night px-5 py-4 md:px-6 md:py-5">
                  <Icon className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <div>
                    <dt className="sr-only">{text}</dt>
                    <dd>
                      <span className="block font-display text-xl font-semibold text-paper tabular">{strong}</span>
                      <span className="text-sm text-lilac">{text}</span>
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {info && (
        <section className="curtain on-paper relative py-24 md:py-32" aria-labelledby="learn-title">
          <div className="container grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Rise id="learn-title" className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.06]">
                What you'll learn
              </Rise>
              <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {info.learn.map((item, i) => (
                  <li key={item} className="reveal flex gap-3 leading-relaxed text-ink/85" style={{ ["--i" as string]: i }}>
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet text-gold">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {info.who.length > 0 && (
                <>
                  <h2 className="reveal mt-20 font-display text-[1.4rem] font-semibold">Who it's for</h2>
                  <ul className="mt-6 space-y-3">
                    {info.who.map((w) => (
                      <li key={w} className="reveal max-w-[62ch] leading-relaxed text-ink/80">
                        {w}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="reveal rounded-[24px] bg-white p-7 shadow-[0_1px_2px_rgb(var(--ink)/0.06),0_24px_48px_-28px_rgb(var(--violet)/0.45)] lg:sticky lg:top-28">
                <h2 className="font-display text-lg font-semibold">This course includes</h2>
                <ul className="mt-5 space-y-3 text-ink/85">
                  {info.content && (
                    <li className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-violet" aria-hidden />
                      {info.content}
                    </li>
                  )}
                  {info.includes.map((inc) => (
                    <li key={inc} className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-violet" aria-hidden />
                      {inc}
                    </li>
                  ))}
                  <li className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-violet" aria-hidden />
                    Lifetime access, on any device
                  </li>
                </ul>
                <div className="mt-7 [&_.btn]:w-full [&_.btn]:justify-center">
                  <Enroll course={course} />
                </div>
                {hub && (
                  <Link
                    to={`/guides/${hub.slug}`}
                    className="group mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-5 text-sm font-semibold text-violet"
                  >
                    Free {hub.short} guides and exam map
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </section>
      )}

      {said.length > 0 && (
        <section className="relative bg-violet py-24 md:py-32" aria-labelledby="said-title">
          <div className="container">
            <Rise id="said-title" className="max-w-[20ch] text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.06] text-paper">
              {said.some((r) => r.passed) ? "Learners who passed, in their words" : "What learners say"}
            </Rise>
            <p className="reveal mt-5 text-lilac" style={{ ["--i" as string]: 1 }}>
              Reviews from this course's Udemy page. {fmt(course.reviews)} ratings in all.
            </p>
            <ul className="mt-12 columns-1 gap-5 md:columns-2 lg:columns-3">
              {said.map((r, i) => (
                <ReviewCard key={i} review={r} index={i} showCourse={false} />
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="curtain on-paper relative py-24 md:py-32" aria-labelledby="related-title">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Rise id="related-title" className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.08]">
                {`More in ${track.name}`}
              </Rise>
              <Link to={`/courses/?track=${track.slug}`} className="group inline-flex items-center gap-2 font-semibold text-violet">
                All {track.name} courses
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c, i) => (
                <li key={c.id} className="reveal" style={{ ["--i" as string]: i }}>
                  <CourseCard course={c} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <StickyEnroll course={course} watch={heroCta} />
    </>
  );
}
