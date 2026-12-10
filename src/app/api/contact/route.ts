import { NextResponse } from "next/server";
import { messageSchema } from "@/components/forms/messageSchema";
import { deliverLead } from "@/lib/notify";
import type { Lead, LeadResponse } from "@/types/lead";

/**
 * General contact-message intake.
 *
 * The sibling of `/api/leads`, and deliberately a separate endpoint rather
 * than a flag on that one: this form's shape is different (an email address
 * instead of a package, an optional phone number instead of a required one),
 * so it validates against its own schema and cannot be used to smuggle a
 * half-filled enquiry past the enquiry rules.
 *
 * Past validation it is the same pipeline. The message is mapped onto a
 * `Lead`, stamped with an id and a server timestamp, and handed to every
 * configured channel in `src/lib/notify` — WhatsApp alert, email notification
 * and the webhook forward — which run in parallel and independently.
 * `enquiry_channel: "contact_form"` is what tells the alert builders to title
 * it a message rather than a trip enquiry and to offer an email reply.
 *
 * Every reply past validation carries the stamped `lead`, including the
 * failures, because the browser forwards it to the Web3Forms relay itself:
 * Web3Forms' free plan refuses server-to-server calls, so that path has to
 * keep working even when this route's own channels are down.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

/**
 * Basic in-process rate limit, matching `/api/leads`. Good enough to blunt
 * casual abuse on a single instance; swap for Redis / Upstash if the app is
 * scaled horizontally. Kept separate from the enquiry route's map on purpose,
 * so a traveller who has just sent an enquiry is not blocked from also asking
 * a question.
 */
const hits = new Map<string, number[]>();

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  // Keep the map from growing without bound on long-lived instances.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(key);
    }
  }

  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request): Promise<NextResponse<LeadResponse>> {
  const ip = clientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages from this connection. Please try again shortly." },
      { status: 429 },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const parsed = messageSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Some details need fixing.",
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      },
      { status: 400 },
    );
  }

  // Honeypot: only automated submitters fill this in.
  if (parsed.data.company) {
    return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }

  const data = parsed.data;

  const lead: Lead = {
    lead_id: crypto.randomUUID(),
    customer_name: data.fullName,
    mobile_number: (data.mobile ?? "").replace(/\D/g, ""),
    country_code: data.countryCode,
    email: data.email,
    subject: data.subject,
    destination: "",
    package_name: "",
    departure_batch: "",
    occupancy: "",
    traveller_count: "",
    additional_requirements: data.message,
    source_page: data.sourcePage ?? "",
    enquiry_channel: "contact_form",
    created_at: new Date().toISOString(),
  };

  const report = await deliverLead(lead);

  // Nothing wired up yet — say so rather than claiming the message was sent.
  if (!report.configured) {
    return NextResponse.json({ ok: false, demo: true, lead }, { status: 200 });
  }

  if (!report.delivered) {
    return NextResponse.json(
      { ok: false, error: "We could not reach our message service.", lead },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      lead_id: lead.lead_id!,
      lead,
      delivery: {
        whatsapp: report.whatsapp.status,
        email: report.email.status,
        webhook: report.webhook.status,
      },
    },
    { status: 201 },
  );
}
