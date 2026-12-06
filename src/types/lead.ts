export type EnquiryChannel = "web_form" | "whatsapp";

export type Lead = {
  /** Generated server-side. Null until the API route has created it. */
  lead_id: string | null;
  customer_name: string;
  mobile_number: string;
  country_code: string;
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
