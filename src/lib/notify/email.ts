import type { Lead } from "@/types/lead";
import { leadEmailHtml, leadEmailSubject, leadEmailText } from "./leadMessage";

/**
 * Server-side email delivery for new enquiries.
 *
 * Mirrors `./whatsapp`: the sending service is environment driven, so the
 * business can start on a free tier and move provider later without touching
 * this code. Two providers, **resend** and **brevo** — both real transactional
 * senders, so each needs a From address and a recipient, and both send the HTML
 * template built in `./leadMessage`.
 *
 * Both are plain HTTPS APIs on purpose — no SMTP socket and no extra npm
 * dependency, which keeps this working on Vercel's serverless runtime where
 * outbound SMTP is slow and often blocked.
 *
 * **Web3Forms is deliberately not here.** Its free plan refuses server-to-server
 * calls — Cloudflare answers a non-browser POST with a 403 challenge page, and
 * the JSON error behind it says to call the API client side or buy Pro. That is
 * why its access key is published rather than secret, and why the submission
 * lives in `src/lib/web3forms.ts` and runs in the visitor's browser instead.
 *
 * Nothing here ever runs in the browser: the module is imported only by
 * `/api/leads`, and every credential it reads is a server-only variable.
 */

export type EmailProvider = "resend" | "brevo";

const PROVIDERS: EmailProvider[] = ["resend", "brevo"];

export type EmailResult =
  /** Delivered — `provider` is whichever service accepted it. */
  | { ok: true; provider: EmailProvider }
  /** Nothing configured. Not an error: email is simply not wired up yet. */
  | { ok: false; skipped: true; reason: string }
  | { ok: false; skipped?: false; provider: EmailProvider; error: string };

const TIMEOUT_MS = 8000;
const ATTEMPTS = 2;

function env(name: string): string {
  return (process.env[name] ?? "").trim();
}

/** Comma- or semicolon-separated list, so alerts can go to more than one inbox. */
export function emailRecipients(): string[] {
  const configured = env("LEAD_EMAIL_TO") || env("NEXT_PUBLIC_EMAIL");
  return configured
    .split(/[,;]/)
    .map((address) => address.trim())
    .filter((address) => address.includes("@"));
}

/**
 * The From address. Resend accepts its shared `onboarding@resend.dev` sender
 * before any domain is verified, which is what makes a first test possible in
 * minutes; Brevo needs the address verified in its dashboard, so there is no
 * safe default to fall back to there.
 */
function sender(provider: EmailProvider): string {
  const configured = env("LEAD_EMAIL_FROM");
  if (configured) return configured;
  return provider === "resend" ? "IndiaOnTrip <onboarding@resend.dev>" : "";
}

/** Splits `Name <a@b.com>` into its parts; a bare address keeps an empty name. */
function parseAddress(value: string): { name: string; email: string } {
  const match = value.match(/^\s*(.*?)\s*<\s*([^>]+)\s*>\s*$/);
  if (match) return { name: match[1]!.replace(/^"|"$/g, ""), email: match[2]! };
  return { name: "", email: value.trim() };
}

/**
 * Picks the provider. An explicit `EMAIL_PROVIDER` always wins; otherwise the
 * first provider whose credentials are present is used, so adding a key is all
 * it takes to switch.
 */
export function resolveEmailProvider(): EmailProvider | null {
  const explicit = env("EMAIL_PROVIDER").toLowerCase();
  if (explicit) {
    if ((PROVIDERS as string[]).includes(explicit)) return explicit as EmailProvider;
    console.error(
      `[email] unknown EMAIL_PROVIDER "${explicit}" — expected one of ${PROVIDERS.join(", ")}`,
    );
    return null;
  }

  if (env("RESEND_API_KEY")) return "resend";
  if (env("BREVO_API_KEY")) return "brevo";
  return null;
}

/** True when the chosen provider has everything it needs to send. */
export function emailNotifyConfigured(): boolean {
  const provider = resolveEmailProvider();
  if (!provider) return false;
  return emailRecipients().length > 0 && sender(provider).length > 0;
}

type Message = { to: string[]; from: string; subject: string; text: string; html: string };

type PostResult = { ok: true } | { ok: false; error: string };

async function postJson(
  url: string,
  headers: Record<string, string>,
  body: unknown,
): Promise<PostResult> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });

  if (response.ok) return { ok: true };

  // The provider's own message is the only useful clue for an unverified
  // sender, a bad key or an exhausted quota, so it is kept rather than
  // swallowed.
  const detail = (await response.text().catch(() => "")).slice(0, 300);
  return { ok: false, error: `HTTP ${response.status}${detail ? ` — ${detail}` : ""}` };
}

/** https://resend.com — 3,000 emails/month free at the time of writing. */
async function sendViaResend(message: Message): Promise<PostResult> {
  return postJson(
    "https://api.resend.com/emails",
    { Authorization: `Bearer ${env("RESEND_API_KEY")}` },
    {
      from: message.from,
      to: message.to,
      subject: message.subject,
      text: message.text,
      html: message.html,
    },
  );
}

/** https://brevo.com — 300 emails/day free; the sender must be verified there. */
async function sendViaBrevo(message: Message): Promise<PostResult> {
  const from = parseAddress(message.from);

  return postJson(
    "https://api.brevo.com/v3/smtp/email",
    { "api-key": env("BREVO_API_KEY") },
    {
      sender: { email: from.email, ...(from.name ? { name: from.name } : {}) },
      to: message.to.map((email) => ({ email })),
      subject: message.subject,
      textContent: message.text,
      htmlContent: message.html,
    },
  );
}

/**
 * Sends the enquiry alert.
 *
 * Retried once: a single 5xx or a dropped connection should not lose a lead,
 * and these APIs are idempotent enough in practice that a duplicate alert is a
 * far smaller problem than a missing one. A 4xx is not retried — a bad key or
 * an unverified sender will fail the same way every time.
 */
export async function sendLeadByEmail(lead: Lead): Promise<EmailResult> {
  const provider = resolveEmailProvider();
  if (!provider) return { ok: false, skipped: true, reason: "No email provider configured." };

  const to = emailRecipients();
  if (to.length === 0)
    return { ok: false, skipped: true, reason: "No LEAD_EMAIL_TO recipient configured." };

  const from = sender(provider);
  if (!from)
    return { ok: false, skipped: true, reason: `No LEAD_EMAIL_FROM set for ${provider}.` };

  const message: Message = {
    to,
    from,
    subject: leadEmailSubject(lead),
    text: leadEmailText(lead),
    html: leadEmailHtml(lead),
  };

  const send =
    provider === "resend" ? () => sendViaResend(message) : () => sendViaBrevo(message);

  let lastError = "unknown error";

  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const result = await send();
      if (result.ok) return { ok: true, provider };

      lastError = result.error;
      if (/^HTTP 4/.test(result.error)) break;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
  }

  return { ok: false, provider, error: lastError };
}
