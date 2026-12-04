/**
 * WhatsApp deep links.
 *
 * The confirmed business number is the default, so the WhatsApp CTAs work on
 * any deploy without dashboard configuration. An env var still wins where one
 * is set. `whatsappEnabled` stays as the guard: blank the env var deliberately
 * and every CTA falls back to the on-page enquiry form rather than linking
 * somewhere that does not exist.
 */
export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919988373814"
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
    "Hi IndiaOnTrip! I would like to plan a trip.",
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
 */
export function buildEnquiryWhatsAppMessage(input: EnquiryHandoffInput = {}): string {
  const rows: [string, string][] = [
    ["Name", oneLine(input.name)],
    ["Mobile", oneLine(input.mobile)],
    ["Trip", oneLine(input.packageName)],
    ["Destination", oneLine(input.destination)],
    ["Batch", oneLine(input.batch)],
    ["Travellers", oneLine(input.travellers)],
    ["Occupancy", oneLine(input.occupancy)],
    ["Requirements", oneLine(input.requirements)],
    ["Page", oneLine(input.sourcePage)],
  ];

  const body = rows
    .filter(([, value]) => value.length > 0)
    .map(([label, value]) => `${label}: ${value}`);

  return ["New enquiry from the IndiaOnTrip website", "", ...body].join("\n");
}
