import { useId, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { EMAIL_FIELD, formAction, track } from "@/lib/integrations";

type Props = {
  /** Which Kit form to use: "newsletter" or a deck slug. */
  list: string;
  cta?: string;
  tone?: "night" | "paper";
  /** Shown instead of the form until the form is set up. */
  fallback?: ReactNode;
  className?: string;
};

/**
 * A plain HTML form that posts straight to the email provider, so it works without JavaScript
 * and adds nothing to page weight. Kit then sends the confirmation email (and the download).
 */
export function SignupForm({ list, cta = "Send it to me", tone = "night", fallback = null, className = "" }: Props) {
  const id = useId();
  const [sending, setSending] = useState(false);
  const action = formAction(list);
  if (!action) return <>{fallback}</>;
  const night = tone === "night";

  return (
    <form
      action={action}
      method="post"
      className={className}
      onSubmit={() => {
        setSending(true);
        track("Signup", { list, page: location.pathname });
      }}
    >
      <label htmlFor={id} className={`mb-2 block text-sm font-semibold ${night ? "text-lilac" : "text-ink/70"}`}>
        Your email
      </label>
      <div
        className={`flex flex-col gap-2 rounded-[26px] p-1.5 sm:flex-row sm:rounded-full ${
          night ? "bg-plum/80 shadow-[inset_0_0_0_1px_rgb(var(--lilac)/0.18)]" : "bg-white shadow-[inset_0_0_0_1px_rgb(var(--ink)/0.12)]"
        } focus-within:shadow-[inset_0_0_0_2px_rgb(var(--gold))]`}
      >
        <input
          id={id}
          type="email"
          name={EMAIL_FIELD}
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          className={`min-w-0 flex-1 bg-transparent px-4 py-3 text-base outline-none ${
            night ? "text-paper placeholder:text-lilac/55" : "text-ink placeholder:text-mist"
          }`}
        />
        <button type="submit" disabled={sending} className="btn btn-gold group justify-center disabled:opacity-70">
          {sending ? "Sending…" : cta}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </button>
      </div>
      <p className={`mt-3 text-xs ${night ? "text-lilac/70" : "text-mist"}`}>
        One confirmation email, then the occasional lesson. Unsubscribe in one click.{" "}
        <Link to="/privacy" className="underline">
          Privacy
        </Link>
      </p>
    </form>
  );
}
