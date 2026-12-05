import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Hawk } from "./Hawk";
import { Rise } from "./Rise";
import { SignupForm } from "./SignupForm";
import { DECKS } from "@/lib/guides";

/** The site's email signup. Until Kit is set up it points to the free decks instead. */
export function NewsletterBand({ title = "Get the next free guide first." }: { title?: string }) {
  return (
    <section className="curtain relative overflow-hidden bg-night py-24 md:py-32" aria-labelledby="newsletter-title">
      <Hawk className="pointer-events-none absolute -left-[10%] -top-[30%] w-[60vw] max-w-[700px] text-violet/30" />
      <div className="container relative grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Rise id="newsletter-title" className="max-w-[16ch] text-[clamp(1.9rem,4vw,3.4rem)] font-semibold leading-[1.04] text-paper">
            {title}
          </Rise>
          <p className="reveal mt-6 max-w-[50ch] text-lg leading-relaxed text-lilac" style={{ ["--i" as string]: 1 }}>
            New study decks, PDF guides and exam changes from Amandeep, sent when they're ready. No spam, and no
            selling your address.
          </p>
        </div>
        <div className="reveal lg:col-span-5 lg:col-start-8" style={{ ["--i" as string]: 2 }}>
          <SignupForm
            list="newsletter"
            cta="Subscribe"
            fallback={
              <div className="flex flex-col gap-3">
                {DECKS.map((d) => (
                  <Link
                    key={d.slug}
                    to={`/free/${d.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-[20px] bg-plum/70 px-6 py-5 text-paper transition-colors hover:bg-plum"
                  >
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-gold">Free download</span>
                      <span className="mt-1 block font-display text-lg font-semibold">{d.name}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                ))}
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
