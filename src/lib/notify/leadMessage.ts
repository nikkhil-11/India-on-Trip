import type { Lead } from "@/types/lead";

/**
 * Turns a `Lead` into the text the business owner reads on WhatsApp.
 *
 * Two shapes are produced from the same data:
 *
 * - `leadWhatsAppText` — a multi-line message for providers that allow free-form
 *   text (CallMeBot, Twilio, a self-hosted relay, or the Meta Cloud API inside an
 *   open 24-hour window).
 * - `leadTemplateParams` — single-line parameters for an approved Meta template.
 *   WhatsApp rejects template parameters containing newlines or tabs, so the
 *   summary is flattened with " | " separators instead.
 */

const istTime = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** Fields that may be used as Meta template parameters, in any order. */
export const templateFieldMap = {
  name: (lead: Lead) => lead.customer_name,
  phone: (lead: Lead) => e164(lead),
  email: (lead: Lead) => lead.email ?? "",
  subject: (lead: Lead) => lead.subject ?? "",
  trip: (lead: Lead) => lead.package_name,
  destination: (lead: Lead) => lead.destination,
  batch: (lead: Lead) => lead.departure_batch,
  travellers: (lead: Lead) => lead.traveller_count,
  occupancy: (lead: Lead) => lead.occupancy,
  notes: (lead: Lead) => lead.additional_requirements,
  page: (lead: Lead) => lead.source_page,
  summary: (lead: Lead) => leadSummaryLine(lead),
  received: (lead: Lead) => receivedAt(lead),
  ref: (lead: Lead) => shortRef(lead),
} as const;

export type TemplateField = keyof typeof templateFieldMap;

export function isTemplateField(value: string): value is TemplateField {
  return Object.hasOwn(templateFieldMap, value);
}

/**
 * Splits a lead's number into country code and local part.
 *
 * The form keeps the two apart, so `mobile_number` is normally just the local
 * number — but someone can still paste a full international number into the
 * field. A prefix match alone is not enough to tell the two cases apart: every
 * valid Indian mobile beginning `91…` would look like it already carried the
 * `+91` code. None of the supported countries has a local number longer than 10
 * digits, so total length is what actually distinguishes them.
 */
function splitNumber(lead: Lead): { code: string; local: string } {
  const code = lead.country_code.replace(/\D/g, "");
  const mobile = lead.mobile_number.replace(/\D/g, "");

  const carriesCode =
    mobile.length > 10 && mobile.startsWith(code) && mobile.length - code.length >= 6;

  return { code, local: carriesCode ? mobile.slice(code.length) : mobile };
}

/** Full international number, digits only, e.g. `919876543210`. */
export function leadDigits(lead: Lead): string {
  const { code, local } = splitNumber(lead);
  return `${code}${local}`;
}

/** Readable `+91 98765 43210`, falling back to an unspaced number elsewhere. */
function e164(lead: Lead): string {
  const { code, local } = splitNumber(lead);

  if (local.length === 10) return `+${code} ${local.slice(0, 5)} ${local.slice(5)}`;
  return `+${code} ${local}`;
}

/**
 * Whether there is a real number to call or open a chat with.
 *
 * The trip enquiry form requires one, but the general contact form does not —
 * someone writing about a career or a piece of feedback may leave it blank.
 * `country_code` defaults to `+91` either way, so a blank number would
 * otherwise render as a bare "+91" and a `wa.me/91` link that opens nothing.
 */
function hasPhone(lead: Lead): boolean {
  return splitNumber(lead).local.length > 0;
}

/** `e164`, or an empty string when there is no number — so the row is dropped. */
function phoneOrBlank(lead: Lead): string {
  return hasPhone(lead) ? e164(lead) : "";
}

/** Titles the alert by what it is, so the inbox can be triaged at a glance. */
function alertTitle(lead: Lead): string {
  return lead.enquiry_channel === "contact_form"
    ? "New IndiaOnTrip message"
    : "New IndiaOnTrip enquiry";
}

function receivedAt(lead: Lead): string {
  const when = new Date(lead.created_at);
  if (Number.isNaN(when.getTime())) return "";
  return `${istTime.format(when)} IST`;
}

/** First block of the UUID — enough to match a WhatsApp ping to a CRM record. */
function shortRef(lead: Lead): string {
  return lead.lead_id ? lead.lead_id.split("-")[0]! : "";
}

/**
 * Collapses whitespace so free-text notes cannot break a single-line format or
 * smuggle fake labels into the message the owner reads.
 */
function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

/** `Ankit Rastogi | +91 98765 43210 | Winter Spiti Valley Group Trip | 4 pax` */
export function leadSummaryLine(lead: Lead): string {
  return [
    oneLine(lead.customer_name),
    e164(lead),
    oneLine(lead.package_name),
    lead.traveller_count && `${oneLine(lead.traveller_count)} pax`,
    lead.departure_batch && oneLine(lead.departure_batch),
  ]
    .filter(Boolean)
    .join(" | ");
}

/**
 * The multi-line notification. Every optional field is dropped when empty, so
 * a bare enquiry stays short and a detailed one carries everything.
 *
 * The trailing `wa.me` link is the point of the whole message: the owner taps it
 * and is already in a chat with the traveller.
 */
export function leadWhatsAppText(lead: Lead): string {
  const rows: [string, string][] = [
    ["Name", oneLine(lead.customer_name)],
    ["Phone", phoneOrBlank(lead)],
    ["Email", oneLine(lead.email ?? "")],
    ["Subject", oneLine(lead.subject ?? "")],
    ["Trip", oneLine(lead.package_name)],
    ["Destination", oneLine(lead.destination)],
    ["Batch", oneLine(lead.departure_batch)],
    ["Travellers", oneLine(lead.traveller_count)],
    ["Occupancy", oneLine(lead.occupancy)],
    ["Notes", oneLine(lead.additional_requirements)],
    ["Page", oneLine(lead.source_page)],
  ];

  const body = rows
    .filter(([, value]) => value.length > 0)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  const footer = [
    // Short link on purpose: the prefilled version (`leadReplyHref`) is a few
    // hundred characters once encoded, which would swamp a chat message. In
    // the email it is a button, so the length never shows.
    //
    // A general contact message may carry no phone number at all, in which
    // case there is no chat to open and the line is dropped rather than
    // printing a wa.me link to a country code.
    hasPhone(lead) && `Reply: https://wa.me/${leadDigits(lead)}`,
    lead.email && `Reply by email: ${oneLine(lead.email)}`,
    receivedAt(lead) && `Received: ${receivedAt(lead)}`,
    shortRef(lead) && `Ref: ${shortRef(lead)}`,
  ].filter(Boolean);

  return [`*${alertTitle(lead)}*`, "", body, "", ...footer].join("\n");
}

/** Meta rejects a parameter longer than this, so a long note is trimmed. */
const MAX_PARAM_LENGTH = 900;

/**
 * Parameters for an approved Meta template, in the order its `{{n}}`
 * placeholders appear. With no field list configured the template is assumed to
 * take a single `{{1}}` holding the whole summary line.
 *
 * Two Meta rules shape this: a parameter may not be empty, and it may not
 * contain a newline or tab. A parameter of only punctuation is also a common
 * rejection, so an absent value becomes "N/A" rather than a dash.
 */
export function leadTemplateParams(lead: Lead, fields: TemplateField[] = []): string[] {
  const chosen = fields.length > 0 ? fields : (["summary"] as TemplateField[]);

  return chosen.map((field) => {
    const value = oneLine(templateFieldMap[field](lead));
    if (!value) return "N/A";
    return value.length > MAX_PARAM_LENGTH ? `${value.slice(0, MAX_PARAM_LENGTH - 1)}…` : value;
  });
}

/**
 * The welcome the owner sends *back* to the traveller, prefilled into the
 * reply link so answering a lead is one tap and a Send rather than typing the
 * same greeting out again.
 *
 * Written in the business's voice, because the business is the sender here —
 * the opposite of the website hand-off in `@/lib/whatsapp`, which the
 * traveller sends to us. Warm and unhurried on purpose: it thanks them, says
 * they are welcome, confirms what they asked for so they know the enquiry
 * arrived intact, says what is coming next, and ends on a question and an
 * open invitation, so the conversation continues instead of stalling after
 * the greeting.
 *
 * Deliberately promises nothing that is not already true: no price, no held
 * seat, no confirmed booking. It is a draft in the owner's WhatsApp, editable
 * before Send, not an automated message.
 */
export function buildLeadReplyMessage(lead: Lead): string {
  const name = oneLine(lead.customer_name).split(" ")[0] ?? "";
  const greeting = name ? `Namaste ${name} 🙏` : "Namaste 🙏";

  const request = [
    oneLine(lead.package_name),
    oneLine(lead.departure_batch),
    lead.traveller_count && `${oneLine(lead.traveller_count)} travellers`,
    oneLine(lead.occupancy),
  ]
    .filter(Boolean)
    .join(" | ");

  const lines = [
    greeting,
    "",
    "Thank you so much for your enquiry — it is a pleasure to hear from you, and a warm welcome to IndiaOnTrip!",
  ];

  if (request) lines.push("", `Your request: ${request}`);

  lines.push(
    "",
    "It would be our pleasure to plan this journey for you. I will share the day-wise itinerary, seat availability and the complete cost right here, shortly.",
    "",
    "Whenever convenient, may I know which city you will be travelling from? And please do ask me anything at all — I am always happy to help. 😊",
  );

  return lines.join("\n");
}

/**
 * The one-tap reply link used by every alert: the traveller's chat with the
 * welcome above already typed into it.
 */
export function leadReplyHref(lead: Lead): string {
  return `https://wa.me/${leadDigits(lead)}?text=${encodeURIComponent(buildLeadReplyMessage(lead))}`;
}

/* -------------------------------------------------------------------------
 * Email
 *
 * The same lead, shaped for an inbox instead of a chat window. Subject line
 * carries enough to triage from the notification alone; the body repeats every
 * field and ends with the same one-tap `wa.me` reply link as the WhatsApp
 * alert, because replying on WhatsApp is still how the business answers.
 * ---------------------------------------------------------------------- */

/** Rows shared by the text and HTML bodies — empty fields are dropped. */
function emailRows(lead: Lead): [string, string][] {
  return (
    [
      ["Name", oneLine(lead.customer_name)],
      ["Phone", phoneOrBlank(lead)],
      ["Email", oneLine(lead.email ?? "")],
      ["Subject", oneLine(lead.subject ?? "")],
      ["Trip", oneLine(lead.package_name)],
      ["Destination", oneLine(lead.destination)],
      ["Batch", oneLine(lead.departure_batch)],
      ["Travellers", oneLine(lead.traveller_count)],
      ["Occupancy", oneLine(lead.occupancy)],
      ["Notes", oneLine(lead.additional_requirements)],
      ["Page", oneLine(lead.source_page)],
      ["Received", receivedAt(lead)],
      ["Ref", shortRef(lead)],
    ] as [string, string][]
  ).filter(([, value]) => value.length > 0);
}

/**
 * Label/value pairs for a form-to-email relay that renders its own template
 * from whatever fields it is given (Web3Forms and the like). The keys become
 * the row labels in the email the owner receives, so they are written for a
 * human rather than as snake_case field names.
 */
export function leadEmailFields(lead: Lead): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const [label, value] of emailRows(lead)) fields[label] = value;
  if (hasPhone(lead)) fields["Reply on WhatsApp"] = leadReplyHref(lead);
  return fields;
}

/**
 * `New enquiry: Winter Spiti Valley Group Trip — Ankit Rastogi (2 pax)`, or
 * `New message: Careers — Ankit Rastogi` for a general contact message.
 */
export function leadEmailSubject(lead: Lead): string {
  const who = oneLine(lead.customer_name) || "Website visitor";

  if (lead.enquiry_channel === "contact_form") {
    const subject = oneLine(lead.subject ?? "") || "General enquiry";
    return `New message: ${subject} — ${who}`;
  }

  const trip = oneLine(lead.package_name) || "Trip enquiry";
  const pax = lead.traveller_count ? ` (${oneLine(lead.traveller_count)} pax)` : "";
  return `New enquiry: ${trip} — ${who}`.concat(pax);
}

/** Plain-text part. Every mail client can read this one. */
export function leadEmailText(lead: Lead): string {
  const body = emailRows(lead)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  return [
    alertTitle(lead),
    "",
    body,
    "",
    ...(hasPhone(lead)
      ? [`Call: tel:+${leadDigits(lead)}`, `Reply on WhatsApp: ${leadReplyHref(lead)}`]
      : []),
    ...(lead.email ? [`Reply by email: ${oneLine(lead.email)}`] : []),
  ].join("\n");
}

/**
 * Escapes every value before it reaches the HTML part. Lead fields are visitor
 * input, so a note containing `<` must render as text, not as markup, in the
 * owner's mail client.
 */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** HTML part — a plain table, styled inline so every mail client renders it. */
export function leadEmailHtml(lead: Lead): string {
  const rows = emailRows(lead)
    .map(
      ([label, value]) =>
        `<tr>` +
        `<td style="padding:6px 14px 6px 0;color:#64748b;font-size:13px;white-space:nowrap;vertical-align:top">${escapeHtml(label)}</td>` +
        `<td style="padding:6px 0;color:#0f172a;font-size:14px;font-weight:600">${escapeHtml(value)}</td>` +
        `</tr>`,
    )
    .join("");

  const digits = leadDigits(lead);
  const heading =
    lead.enquiry_channel === "contact_form" ? "New website message" : "New trip enquiry";

  /**
   * A general contact message may arrive with an email address and no phone
   * number, so the action buttons are built from what the lead actually
   * carries — a "Call +91" button on a blank number is worse than no button.
   */
  const actions = [
    hasPhone(lead) &&
      `<a href="${escapeHtml(leadReplyHref(lead))}" style="display:inline-block;background:#128c7e;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-size:14px;font-weight:600">Reply on WhatsApp</a>`,
    hasPhone(lead) &&
      `<a href="tel:+${digits}" style="display:inline-block;margin-left:10px;color:#1d4ed8;text-decoration:none;padding:10px 4px;font-size:14px;font-weight:600">Call +${escapeHtml(digits)}</a>`,
    lead.email &&
      `<a href="mailto:${escapeHtml(lead.email)}" style="display:inline-block;margin-left:10px;color:#1d4ed8;text-decoration:none;padding:10px 4px;font-size:14px;font-weight:600">Reply by email</a>`,
  ].filter(Boolean);

  return [
    `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;background:#f8fafc;padding:24px">`,
    `<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:24px">`,
    `<p style="margin:0 0 4px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#64748b">IndiaOnTrip</p>`,
    `<h1 style="margin:0 0 18px;font-size:20px;color:#0f172a">${heading}</h1>`,
    `<table style="border-collapse:collapse;width:100%">${rows}</table>`,
    ...(actions.length > 0 ? [`<p style="margin:22px 0 0">`, ...actions, `</p>`] : []),
    `</div></div>`,
  ].join("");
}
