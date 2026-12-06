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
 * **One key, every environment.** A Web3Forms key emails whichever address
 * created it and the free plan cannot redirect a single submission, so a
 * separate preview inbox would need a second account. That was declined, so
 * preview and production both mail the business inbox and test enquiries are
 * instead labelled — see `TEST_SUBJECT_PREFIX` below. Set
 * `NEXT_PUBLIC_WEB3FORMS_TEST_ACCESS_KEY` later and preview switches to it
 * with no code change.
 */

const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 8000;

/**
 * True only on a developer's own machine: `next dev`, with none of Vercel's
 * system variables present. Read literally, like every other `NEXT_PUBLIC_*`
 * lookup here, because only literal lookups are inlined at build time.
 */
/**
 * The live key, registered to the business inbox.
 *
 * Hardcoded rather than left to the environment, and safe to commit: Web3Forms
 * publishes this value next to the words "This is a public key. You can use it
 * in client side code", because the browser has to send it anyway. It sits
 * here for the same reason `BUSINESS_NUMBER` sits in `@/lib/whatsapp` — so a
 * deploy works from a `git push` alone, with no dashboard step to forget. The
 * worst someone can do with it is spend the 250/month quota, which Web3Forms'
 * own spam filtering is there to stop.
 */
const DEFAULT_KEY = "863c244e-26e0-417e-9727-c5e2c061e842";

/**
 * The key for this build. Environment variables still win where set, so a
 * second Web3Forms account can be slotted in later without touching code —
 * but every environment has a working key by default.
 *
 * `NEXT_PUBLIC_*` is inlined at build time, so an override set in Vercel needs
 * a redeploy before it takes effect.
 */
export const WEB3FORMS_KEY = (
  (isTestDeploy
    ? process.env.NEXT_PUBLIC_WEB3FORMS_TEST_ACCESS_KEY ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
    : process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY) || DEFAULT_KEY
).trim();

/**
 * Preview and local builds share the live inbox, so every enquiry they send
 * carries this in the subject. Without it a test submission is indistinguishable
 * from a real traveller at a glance in the inbox list.
 */
const TEST_SUBJECT_PREFIX = "[TEST] ";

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
  // Only reachable if someone deliberately blanks the key to switch the relay
  // off; there is a working default otherwise.
  if (!web3formsEnabled())
    return { ok: false, skipped: true, reason: "Web3Forms key blanked for this build." };

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: isTestDeploy
          ? TEST_SUBJECT_PREFIX + leadEmailSubject(lead)
          : leadEmailSubject(lead),
        from_name: isTestDeploy ? "IndiaOnTrip Website (test)" : "IndiaOnTrip Website",
        ...leadEmailFields(lead),
        ...(isTestDeploy
          ? { Environment: "Preview / local build — not a real enquiry" }
          : {}),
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
