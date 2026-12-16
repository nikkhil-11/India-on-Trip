import type { IconName } from "@/components/ui/Icon";

/**
 * Payment page content.
 *
 * Every figure on this page comes from the owner's own "India On Trip —
 * Payment Modes" document: the Canara Bank account, the IFSC, the branch and
 * the UPI ID. Nothing here invents a booking amount, a balance due date or a
 * GST treatment — those are still unconfirmed (see the "to confirm" note in
 * `data/legal/terms.ts`), so the page points at the written confirmation the
 * traveller receives rather than publishing a number we cannot stand behind.
 *
 * The site takes no payment itself. There is no checkout, no card field and no
 * saved instrument anywhere on it, which is what the contact FAQ already
 * promises — this page is the published list of the channels we do use, so a
 * traveller can tell a real request from a fraudulent one.
 */

export const paymentsPage = {
  eyebrow: "Payment modes",
  title: "How to pay for your trip",
  lede:
    "Pay by UPI or a direct bank transfer to the account below — the only account we use. Nothing is taken on this website, and we ask for money only after you have the itinerary, the cost and the confirmation in writing.",
} as const;

/** The three things a traveller wants settled before they transfer anything. */
export const paymentPromises: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "document",
    title: "Written confirmation first",
    text: "You get the itinerary, the inclusions and the full cost in writing before any amount is due.",
  },
  {
    icon: "cash",
    title: "One account, published here",
    text: "UPI or bank transfer to the Canara Bank account below. We never ask you to pay anywhere else.",
  },
  {
    icon: "lock",
    title: "No card details, ever",
    text: "This site has no checkout. We will never ask for a card number, a CVV, a PIN or an OTP.",
  },
];

/**
 * Canara Bank current account, exactly as the payment-modes document gives it.
 * `holder` is listed first on purpose: the account name is the one field a
 * traveller can check in their own banking app before they confirm a transfer,
 * which is what makes a wrong account obvious.
 */
export const bankAccount = {
  holder: "INDIAONTRIP",
  bank: "Canara Bank",
  accountNumber: "120043077838",
  ifsc: "CNRB0003301",
  branch: "Mohali, Phase 7, Industrial Area",
} as const;

/** The fields shown as copyable rows, in the order a transfer form asks for them. */
export const bankFields: { label: string; value: string; note?: string; mono?: boolean }[] = [
  {
    label: "Account holder",
    value: bankAccount.holder,
    note: "Your banking app should show this name before you confirm. If it shows anything else, stop and call us.",
  },
  { label: "Bank name", value: bankAccount.bank },
  { label: "Account number", value: bankAccount.accountNumber, mono: true },
  { label: "IFSC code", value: bankAccount.ifsc, mono: true },
  { label: "Branch", value: bankAccount.branch },
];

export const upi = {
  id: "i9878946549@canara",
  payeeName: "India On Trip",
  qr: "/images/payments/upi-qr.png",
  apps: ["Google Pay", "PhonePe", "Paytm", "BHIM", "Any UPI app"],
} as const;

/**
 * The UPI intent link behind the "Open in a UPI app" button.
 *
 * `pa` and `pn` only — no `am`, because the amount differs per booking and a
 * prefilled figure on a public page would be wrong for almost everyone who
 * taps it. The traveller types the amount their confirmation names.
 */
export const upiIntentHref = `upi://pay?pa=${encodeURIComponent(upi.id)}&pn=${encodeURIComponent(
  upi.payeeName,
)}&cu=INR`;

export const paymentSteps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "chat",
    title: "Send your enquiry",
    text: "Tell us your dates and group size. We come back with the plan, what it includes and what it costs.",
  },
  {
    icon: "document",
    title: "Get it in writing",
    text: "Your confirmation names the trip, the departure, the travellers, the amount due and the date it is due by.",
  },
  {
    icon: "cash",
    title: "Pay by UPI or transfer",
    text: "Use the QR, the UPI ID or the bank details below. Pay the amount on your confirmation — nothing more.",
  },
  {
    icon: "camera",
    title: "Send the receipt",
    text: "Share the screenshot or the UTR number on WhatsApp or by email, and we acknowledge it the same working day.",
  },
];

/** Transfer modes, with the honest version of how long each one takes. */
export const transferModes: { label: string; text: string }[] = [
  { label: "UPI", text: "Instant, around the clock. Per-transaction and daily limits are set by your own bank and app." },
  { label: "IMPS", text: "Instant, including weekends and bank holidays. Usually the simplest route for a larger amount." },
  { label: "NEFT", text: "Settles in batches through the day. Allow a few hours, and longer if you send it late in the evening." },
  { label: "RTGS", text: "Same-day for ₹2 lakh and above, within RTGS working hours." },
];

/**
 * The fraud checklist. Written as things we will never do, because that is the
 * form a traveller can actually act on when a stranger calls claiming to be us.
 */
export const paymentSafety: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "shield",
    title: "Only this account",
    text: "The Canara Bank account and UPI ID on this page are the only ones we use. We will never message you new account details, and a request to pay a personal account or a different UPI ID is not from us.",
  },
  {
    icon: "lock",
    title: "Never an OTP, PIN or CVV",
    text: "No one from our team will ask for a one-time password, a card number, a CVV, a UPI PIN or remote access to your phone. Nobody legitimate needs any of these to receive money from you.",
  },
  {
    icon: "alert",
    title: "No payment request links",
    text: "A UPI 'collect' or 'request money' notification asks you to approve money leaving your account. We do not send them. To pay us you push the money yourself, using the QR or the details here.",
  },
  {
    icon: "headset",
    title: "Check before you send",
    text: "If anything about a payment instruction looks different — a new number, an urgent deadline, a changed account — stop and call the office number on this site before you transfer anything.",
  },
];

/** What makes a receipt matchable to a booking at our end. */
export const receiptChecklist: string[] = [
  "Lead traveller's name, exactly as it is on the confirmation",
  "Trip name and departure date",
  "Amount paid and the date you paid it",
  "The UTR / transaction reference, or a screenshot that shows it",
];

export const paymentFaqs: { q: string; a: string }[] = [
  {
    q: "Can I pay by card on this website?",
    a: "No. There is no checkout, no card field and no saved payment method anywhere on this site, and there is no account to register for. Payment is by UPI or bank transfer to the account published on this page, after we have confirmed your booking in writing. If a page claiming to be us asks you for a card number, it is not us.",
  },
  {
    q: "How much do I have to pay to confirm a booking?",
    a: "The booking amount depends on the trip, the departure and how close to it you are booking, so your written confirmation names the exact figure and the date it is due by. Please pay the amount on your confirmation rather than assuming a standard percentage.",
  },
  {
    q: "When is the balance due?",
    a: "Your confirmation names the balance and its due date. Where a balance is still outstanding, a revised price can apply to that balance if costs move — and if that happens we tell you before taking it. Once a trip is paid in full, the price is fixed.",
  },
  {
    q: "Is GST included in the price I was quoted?",
    a: "Ask us to state it on your quote, and we will put it in writing before you pay. We would rather answer it for your specific trip than publish a blanket line here that turns out not to apply to your booking.",
  },
  {
    q: "Will I get a receipt?",
    a: "Yes. Send us the transaction screenshot or the UTR number once you have paid and we acknowledge it the same working day, with a receipt against your booking. If you have not heard back within one working day, chase us — do not assume it arrived.",
  },
  {
    q: "I paid but used the wrong amount or the wrong reference. What now?",
    a: "Message us straight away with the UTR number and what happened. A mismatched amount or a missing reference is a bookkeeping problem, not a lost payment — we can trace it against the account. The sooner you tell us, the sooner it is matched to your booking.",
  },
  {
    q: "What happens to my payment if I cancel?",
    a: "The Cancellation & Refund Policy sets out what is refundable and how a refund is made. Cancellation requests must come by email so there is a dated record of them — a WhatsApp message is not a cancellation.",
  },
  {
    q: "Someone is asking me to pay a different account. Is that you?",
    a: "No. The account holder name, account number, IFSC and UPI ID on this page are the only ones we use, and they do not change by message. If you are asked to pay anything else, stop, do not transfer, and call the office number on this site to check.",
  },
];
