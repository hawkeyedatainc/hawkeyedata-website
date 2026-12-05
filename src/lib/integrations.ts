import config from "@/data/integrations.json";

type Forms = Record<string, string>;

/**
 * Where a signup form posts. Kit: open the form in Kit, choose Embed > HTML, and copy the
 * <form action="..."> address into src/data/integrations.json. Empty means not set up yet.
 */
export function formAction(list: string): string | null {
  const forms = config.newsletter.forms as Forms;
  return forms[list] || forms.newsletter || null;
}

export const EMAIL_FIELD = config.newsletter.emailField;

export const newsletterReady = () => Boolean(formAction("newsletter"));

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string>) => void };
  }
}

/** Records a named event in Umami when it's set up; does nothing otherwise. */
export function track(name: string, data?: Record<string, string>) {
  try {
    window.umami?.track(name, data);
  } catch {
    /* analytics must never break the page */
  }
}
