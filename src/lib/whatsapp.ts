/**
 * WhatsApp deep links.
 *
 * The confirmed business number is the default, so the WhatsApp CTAs work on
 * any deploy without dashboard configuration. An env var still wins where one
 * is set. `whatsappEnabled` stays as the guard: blank the env var deliberately
 * and every CTA falls back to the on-page enquiry form rather than linking
 * somewhere that does not exist.
 *
 * Preview and local builds use the owner's own handset instead, so an enquiry
 * sent while testing a preview link lands on his WhatsApp rather than in the
 * live business inbox. See `TEST_NUMBER` below.
 */

import { isTestDeploy } from "@/lib/deployEnv";

/** The public number on the live site. */
const BUSINESS_NUMBER = "919988373814";

/**
 * The owner's handset, used on everything that is not a production build.
 * Already the `LEAD_WHATSAPP_TO` value in `.env.example`, so it is the number
 * test enquiries have always been expected to reach.
 */
const TEST_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_TEST_NUMBER || "918544993278";

/**
 * The number every CTA and the enquiry hand-off point at. Inlined at build
 * time, so changing the Vercel variables needs a redeploy to take effect.
 */
export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
  (isTestDeploy ? TEST_NUMBER : BUSINESS_NUMBER)
).replace(/\D/g, "");

export const whatsappEnabled = WHATSAPP_NUMBER.length > 0;

export type WhatsAppMessageInput = {
  name?: string;
  packageName?: string;
  destination?: string;
  batch?: string;
  travellers?: string;
};

/** Builds the prefilled message, leaving out any line we have no value for. */
export function buildWhatsAppMessage(input: WhatsAppMessageInput = {}): string {
  const lines = [
    "Namaste IndiaOnTrip 🙏 I would love to plan a trip with you.",
    input.name && `Name: ${input.name}`,
    input.packageName && `Package: ${input.packageName}`,
    input.destination && `Destination: ${input.destination}`,
    input.batch && `Travel batch: ${input.batch}`,
    input.travellers && `Travellers: ${input.travellers}`,
  ].filter(Boolean);

  return lines.join("\n");
}

/**
 * Returns a wa.me link, or `null` when no number is configured so callers can
 * fall back to `#enquiry` instead of rendering a dead link.
 */
export function whatsappHref(input: WhatsAppMessageInput = {}): string | null {
  if (!whatsappEnabled) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(input))}`;
}

/** wa.me link when configured, otherwise the in-page enquiry anchor. */
export function whatsappHrefOrFallback(input: WhatsAppMessageInput = {}, fallback = "#enquiry"): string {
  return whatsappHref(input) ?? fallback;
}

export type EnquiryHandoffInput = {
  name?: string;
  mobile?: string;
  packageName?: string;
  destination?: string;
  batch?: string;
  occupancy?: string;
  travellers?: string;
  requirements?: string;
  sourcePage?: string;
};

/** Keeps a free-text answer on one line so the message stays readable. */
function oneLine(value: string | undefined): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

/**
 * The whole enquiry, prefilled into the traveller's own WhatsApp.
 *
 * This is the hand-off used by the enquiry form: the traveller taps Send, so
 * the message arrives as an ordinary WhatsApp chat from them. No Cloud API, no
 * business verification and no per-message cost — and because they opened the
 * conversation, we can reply freely rather than through an approved template.
 *
 * Written in the traveller's own voice, because they are the one sending it:
 * a greeting, then what they want, and only then the details the form already
 * collected. A header like "New enquiry from the website" would read as if the
 * business were talking, which is wrong in their chat history — and it is the
 * first thing they see when they reply to us later. Kept warm but plain, so it
 * still sounds like a person typing rather than a form submission.
 */
export function buildEnquiryWhatsAppMessage(input: EnquiryHandoffInput = {}): string {
  const trip = oneLine(input.packageName);
  const destination = oneLine(input.destination);

  const wish = trip
    ? `I would love to book the ${trip}.`
    : destination
      ? `I would love to plan a trip to ${destination} with you.`
      : "I would love to plan a trip with you.";

  const rows: [string, string][] = [
    ["Name", oneLine(input.name)],
    ["Mobile", oneLine(input.mobile)],
    // Repeated under the details even when the opening line names it, so the
    // enquiry stays readable as a single block when it is forwarded on.
    ["Trip", trip],
    ["Destination", destination],
    ["Batch", oneLine(input.batch)],
    ["Travellers", oneLine(input.travellers)],
    ["Occupancy", oneLine(input.occupancy)],
    ["Requirements", oneLine(input.requirements)],
    ["Page", oneLine(input.sourcePage)],
  ];

  const body = rows
    .filter(([, value]) => value.length > 0)
    .map(([label, value]) => `${label}: ${value}`);

  return [
    "Namaste IndiaOnTrip 🙏",
    "",
    `${wish} Here are my details:`,
    "",
    ...body,
    "",
    "Could you please share the availability and the next steps? Thank you!",
  ].join("\n");
}
