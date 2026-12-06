import { isTestDeploy } from "@/lib/deployEnv";
import { leadEmailFields, leadEmailSubject } from "@/lib/notify/leadMessage";
import type { Lead } from "@/types/lead";

/**
 * Web3Forms submission — from the browser, on purpose.
 *
 * Web3Forms is a form-to-email relay: it emails whichever address created the
 * access key and builds the message itself from the labelled fields it is
 * handed, so there is no sender or recipient to configure here.
 *
 * **Why this runs client-side.** Its free plan refuses server-to-server calls.
 * A POST from Node is answered by Cloudflare with a 403 challenge page, and the
 * JSON behind it reads "Use our API in client side or contact support with
 * server IP address (Pro plan is required)". The browser is the supported path,
 * which is also why the key is published rather than kept secret — Web3Forms
 * prints "This is a public key. You can use it in client side code" next to it.
 *
 * The trade-off that buys: the key is visible in the page source, so anyone can
 * post to it and spend the monthly quota. Web3Forms' own spam filtering is the
 * defence; `/api/leads` still validates and rate-limits every enquiry that goes
 * through the form itself.
 *
 * **Two keys, one per environment.** A Web3Forms key emails whichever address
 * created it, and the free plan has no way to redirect a single submission
 * elsewhere, so routing preview enquiries to a different inbox means a second
 * key registered to that address. Production uses
 * `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`; preview and local `next dev` prefer
 * `NEXT_PUBLIC_WEB3FORMS_TEST_ACCESS_KEY`.
 */

const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 8000;

/**
 * True only on a developer's own machine: `next dev`, with none of Vercel's
 * system variables present. Read literally, like every other `NEXT_PUBLIC_*`
 * lookup here, because only literal lookups are inlined at build time.
 */
const isLocalDev =
  !process.env.NEXT_PUBLIC_VERCEL_ENV && process.env.NODE_ENV === "development";

/**
 * The key for this build, inlined at build time — so it must be set before the
 * build, not after, and changing it in Vercel needs a redeploy.
 *
 * A **preview** build with no test key falls through to an empty string rather
 * than borrowing the production one. That is deliberate: a preview link is a
 * URL other people can open, and one that quietly mails the live business
 * inbox is worse than one that shows the DEMO MODE panel and names the
 * variable to set.
 *
 * **Local `next dev` does borrow it**, because the opposite trade-off applies:
 * nobody else can reach localhost, the only person submitting is the developer
 * testing their own form, and an enquiry that cannot be delivered makes the
 * whole success path — the thank-you dialog included — impossible to try. Set
 * the test key and it wins here too.
 */
export const WEB3FORMS_KEY = (
  isTestDeploy
    ? (process.env.NEXT_PUBLIC_WEB3FORMS_TEST_ACCESS_KEY ?? "") ||
      (isLocalDev ? (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "") : "")
    : (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "")
).trim();

export function web3formsEnabled(): boolean {
  return WEB3FORMS_KEY.length > 0;
}

export type Web3FormsResult =
  | { ok: true }
  | { ok: false; skipped: true; reason: string }
  | { ok: false; skipped?: false; error: string };

/**
 * Posts one lead. Never throws: the caller decides what a failure means, and a
 * dead relay must not take the rest of the submit handler down with it.
 */
export async function sendLeadToWeb3Forms(lead: Lead): Promise<Web3FormsResult> {
  if (!web3formsEnabled())
    return {
      ok: false,
      skipped: true,
      reason: isTestDeploy
        ? "No NEXT_PUBLIC_WEB3FORMS_TEST_ACCESS_KEY set for this preview build."
        : "No NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY set.",

    };

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: leadEmailSubject(lead),
        from_name: "IndiaOnTrip Website",
        ...leadEmailFields(lead),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    const raw = await response.text().catch(() => "");

    type Reply = { success?: unknown; message?: unknown };

    let body: Reply | null = null;
    try {
      body = raw ? (JSON.parse(raw) as Reply) : null;
    } catch {
      // A reply we cannot parse is judged on its HTTP status alone.
    }

    const message = typeof body?.message === "string" ? body.message : `HTTP ${response.status}`;

    /**
     * A spam-flagged or rejected submission still comes back 200 with
     * `success: false`, so the status alone is not proof that it was emailed.
     */
    if (!response.ok || body?.success === false) return { ok: false, error: message };

    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}
