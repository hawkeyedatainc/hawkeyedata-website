import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import { PROFILE, type Review, courses, coursePath, examCodes, fmt, reviews } from "@/lib/catalog";
import { Rise } from "./Rise";

const courseOf = new Map(courses.map((c) => [c.id, c]));

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, s) => {
        const fill = Math.max(0, Math.min(1, rating - s));
        return (
          <span key={s} className="relative h-4 w-4">
            <Star className="absolute inset-0 h-4 w-4 text-gold/35" aria-hidden />
            {fill > 0 && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className="h-4 w-4 fill-gold text-gold" aria-hidden />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}

/** One real Udemy review. Lives in a CSS-columns list, so it must not break across columns. */
export function ReviewCard({ review, index = 0, showCourse = true }: { review: Review; index?: number; showCourse?: boolean }) {
  const course = courseOf.get(review.course);
  const label = course ? examCodes(course)[0] ?? course.title.split(" ")[0] : null;
  return (
    <li
      className="reveal mb-5 break-inside-avoid rounded-[22px] bg-night/60 p-7 ring-1 ring-lilac/10"
      style={{ ["--i" as string]: index % 6 }}
    >
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} />
        {review.passed && (
          <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
            Passed
          </span>
        )}
      </div>
      <blockquote className="mt-4 text-[1.02rem] leading-relaxed text-paper">“{review.text}”</blockquote>
      <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-lilac">
        <span className="font-semibold text-paper">{review.name}</span>
        <span aria-hidden>·</span>
        <span>Udemy review</span>
        {showCourse && course && label && (
          <>
            <span aria-hidden>·</span>
            <Link to={`${coursePath(course)}/`} className="link-sweep font-semibold text-gold" title={course.title}>
              {label}
            </Link>
          </>
        )}
      </p>
    </li>
  );
}

/** Real Udemy student reviews only. The section disappears rather than fall back to invented quotes. */
export function Reviews({ limit = 9 }: { limit?: number }) {
  if (reviews.length < 3) return null;
  // People who say they passed lead; the rest follow round-robin, so one course doesn't fill the wall.
  const passed = reviews.filter((r) => r.passed);
  const byCourse = new Map<number, Review[]>();
  for (const r of reviews.filter((r) => !r.passed)) byCourse.set(r.course, [...(byCourse.get(r.course) ?? []), r]);
  const rest: Review[] = [];
  for (let round = 0; rest.length < reviews.length - passed.length; round++)
    for (const list of byCourse.values()) if (list[round]) rest.push(list[round]);
  const shown = [...passed, ...rest].slice(0, limit);
  const passCount = passed.length;

  return (
    <section className="relative overflow-hidden bg-violet py-24 md:py-36" aria-labelledby="reviews-title">
      <div className="container">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Rise id="reviews-title" className="max-w-[16ch] text-[clamp(2rem,4.6vw,3.9rem)] font-semibold leading-[1.02] text-paper lg:col-span-8">
            They studied here. Then they passed.
          </Rise>
          <dl className="reveal grid grid-cols-2 gap-6 lg:col-span-4" style={{ ["--i" as string]: 1 }}>
            <div>
              <dt className="text-sm text-lilac">Udemy reviews</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-paper tabular">{fmt(PROFILE.reviews)}</dd>
            </div>
            <div>
              <dt className="text-sm text-lilac">Instructor rating</dt>
              <dd className="mt-1 flex items-center gap-2 font-display text-3xl font-semibold text-paper tabular">
                {PROFILE.rating.toFixed(1)}
                <Star className="h-6 w-6 fill-gold text-gold" aria-hidden />
              </dd>
            </div>
          </dl>
        </div>
        <p className="reveal mt-6 max-w-[62ch] text-lilac" style={{ ["--i" as string]: 2 }}>
          Recent reviews from the courses' Udemy pages, {passCount} of them from people who say they passed. Long ones
          are shortened; nothing is reworded.
        </p>

        <ul className="mt-14 columns-1 gap-5 md:columns-2 lg:columns-3">
          {shown.map((r, i) => (
            <ReviewCard key={`${r.course}-${r.name}-${i}`} review={r} index={i} />
          ))}
        </ul>

        <Link to="/courses" className="btn btn-gold group mt-8">
          Find your course
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
