/**
 * Sends one test enquiry to a running server, so the SERVER-side channels
 * (WhatsApp, Resend/Brevo email, the webhook forward) can be verified without
 * filling in the form by hand.
 *
 * It cannot test Web3Forms. That relay refuses server-to-server calls, so the
 * browser posts to it directly — only submitting the real form exercises it.
 *
 *   npm run dev                      # in one terminal
 *   npm run test:lead                # in another
 *   npm run test:lead -- https://www.indiaontrip.com
 *
 * The payload is clearly marked as a test in the name and notes, so the message
 * that lands on WhatsApp is never mistaken for a real traveller.
 */

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const url = `${base}/api/leads`;

const payload = {
  fullName: "TEST LEAD — ignore",
  countryCode: "+91",
  mobile: "9999999999",
  packageName: "Winter Spiti Valley Group Trip",
  departureBatch: "12 Dec 2026",
  travellerCount: "2",
  occupancy: "Double Sharing",
  requirements: "Automated delivery test from scripts/test-lead.mjs.",
  consent: true,
  destination: "Spiti Valley",
  sourcePage: "scripts/test-lead.mjs",
  company: "",
};

console.log(`POST ${url}`);

let response;
try {
  response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
} catch (error) {
  console.error(`\nCould not reach ${url}`);
  console.error(error instanceof Error ? error.message : error);
  console.error("\nIs the server running? Try `npm run dev`.");
  process.exit(1);
}

const body = await response.json().catch(() => null);
console.log(`\nHTTP ${response.status}`);
console.log(JSON.stringify(body, null, 2));

if (body?.ok) {
  const delivery = body.delivery ?? {};
  const where = {
    whatsapp: "the handset on LEAD_WHATSAPP_TO",
    email: "the inbox on LEAD_EMAIL_TO",
    webhook: "the LEADS_WEBHOOK_URL endpoint",
  };

  console.log("");
  for (const channel of ["whatsapp", "email", "webhook"]) {
    const status = delivery[channel] ?? "unknown";
    if (status === "sent") console.log(`${channel}: sent — check ${where[channel]}.`);
    else if (status === "skipped") console.log(`${channel}: skipped — not configured.`);
    else console.log(`${channel}: ${status} — see the server log for the provider error.`);
  }
  process.exit(0);
}

if (body?.demo) {
  console.log(
    "\nDEMO MODE — no delivery channel is configured, so nothing was sent.\n" +
      "That is expected if Web3Forms is your only channel: it is posted from\n" +
      "the browser, not from here, so submit the real form to test it.\n" +
      "For a server-side channel see .env.example.",
  );
  process.exit(1);
}

console.log("\nDelivery failed. The server log has the provider error.");
process.exit(1);
