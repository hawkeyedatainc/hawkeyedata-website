import { Link } from "react-router-dom";
import { MailCheck } from "lucide-react";
import { SplitHeadline } from "@/components/film/SplitHeadline";
import { deckBySlug } from "@/lib/guides";
import { DirectDownload } from "./FreeDeck";

/** Where Kit sends people after they sign up for a deck. */
export default function DeckThanks({ slug }: { slug: string }) {
  const deck = deckBySlug(slug)!;
  return (
    <section className="grid min-h-[80svh] place-items-center pb-20 pt-36">
      <div className="container max-w-3xl text-center">
        <MailCheck className="hero-in mx-auto h-14 w-14 text-gold" aria-hidden />
        <SplitHeadline
          className="mt-8 text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.02] text-paper"
          parts={[{ text: "Check your " }, { text: "inbox", className: "text-gold" }, { text: "." }]}
        />
        <p className="hero-in mx-auto mt-6 max-w-[48ch] text-lg leading-relaxed text-lilac" style={{ ["--i" as string]: 1 }}>
          Confirm your email and the {deck.name} link arrives straight after. Can't wait? Download it now.
        </p>
        <div className="hero-in mt-10 flex flex-wrap justify-center gap-3" style={{ ["--i" as string]: 2 }}>
          <DirectDownload slug={deck.slug} label="Download now" />
          <Link to={`/guides/${deck.hub}`} className="btn btn-ghost">
            Back to the guide
          </Link>
        </div>
      </div>
    </section>
  );
}
