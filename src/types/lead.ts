/**
 * Where a lead came from. `contact_form` is the general message form on the
 * contact page — the same pipeline, but the sender picked a subject rather
 * than a trip, so the alert is titled differently.
 */
export type EnquiryChannel = "web_form" | "whatsapp" | "contact_form";

export type Lead = {
  /** Generated server-side. Null until the API route has created it. */
  lead_id: string | null;
  customer_name: string;
  mobile_number: string;
  country_code: string;
  /**
   * Optional throughout. The trip enquiry form does not ask for an email —
   * the business replies on WhatsApp — so only a general contact message
   * carries one, and every consumer drops the row when it is empty.
   */
  email?: string;
  /** The subject chosen on the general contact form. Empty for a trip enquiry. */
  subject?: string;
  destination: string;
  package_name: string;
  departure_batch: string;
  occupancy: string;
  traveller_count: string;
  additional_requirements: string;
  source_page: string;
  enquiry_channel: EnquiryChannel;
  /** ISO timestamp, added server-side. */
  created_at: string;
};

/** Per-channel outcome, surfaced for debugging. `skipped` = not configured. */
export type DeliveryStatus = "sent" | "skipped" | "failed";

/**
 * Every reply that got as far as validating carries the stamped `lead`, because
 * the browser forwards it to Web3Forms itself — that relay refuses server-side
 * calls, so the client is the only place it can be sent from. See
 * `src/lib/web3forms.ts`.
 */
export type LeadResponse =
  | {
      ok: true;
      lead_id: string;
      lead: Lead;
      /** At least one channel is `sent`; the others may have been skipped. */
      delivery?: { whatsapp: DeliveryStatus; email: DeliveryStatus; webhook: DeliveryStatus };
    }
  /** No server-side delivery channel configured — nothing was sent from here. */
  | { ok: false; demo: true; lead: Lead }
  | { ok: false; error: string; lead?: Lead; fieldErrors?: Record<string, string[]> };
