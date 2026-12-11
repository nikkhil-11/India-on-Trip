import { ADDRESS, EMAIL_LABEL, PHONE_LABEL, businessHours, site } from "@/data/site";
import type { LegalDocument } from "@/types/legal";

/**
 * Cancellation & Refund Policy.
 *
 * SIGN-OFF REQUIRED ON THE DEDUCTION SLAB. The percentages in the two tables
 * below were NOT sourced from anywhere — they are a proposal, written at the
 * owner's instruction after the reference operator turned out to publish no
 * usable figures. A traveller can enforce a percentage printed on this page
 * against us, so the owner must confirm these before the page is public.
 *
 * The proposed slab is graded to stay consistent with the one real slab
 * already on the site: the Kerala operator's 90/60/40/nil table in
 * trips/explore-kerala-with-houseboat.ts. It is deliberately generous at 45+
 * days and absolute inside 7 days.
 *
 * Checked against the reference operator (govacationn.com/cancellation-policy,
 * fetched 2026-12-11). Worth recording so nobody re-checks it expecting
 * numbers:
 *
 * - Every cell in its Deduction column is a literal "-". The raw HTML carries
 *   no percentage at all except the 2.5% gateway charge.
 * - Its only slab table is headed "Short Duration / Weekend Trips (Trips less
 *   than 3 Days)". It publishes no slab whatsoever for trips of three days or
 *   more — which is every Spiti trip we sell.
 *
 * What that page DID settle, and what is therefore stated as fact below: the
 * booking amount is strictly non-refundable, cancellation is by email only,
 * the gateway charge is 2.5% + GST and waived on UPI, a credit note issues
 * within 2 working days, a reschedule or transfer needs 7 days' notice on a
 * fully paid booking, and force majeure gives a 12-month credit note and no
 * cash. Those are sourced; the percentages are not.
 */
export const cancellationPolicy: LegalDocument = {
  href: "/cancellation-policy",
  title: "Cancellation & Refund Policy",
  eyebrow: "If your plans change",
  lede:
    "How to cancel, what comes back to you, and what happens when weather or a closed road forces us to call a trip off. Written to be checked before you book, not after.",
  metaTitle: "Cancellation & Refund Policy",
  metaDescription:
    "IndiaOnTrip's cancellation and refund terms: how to cancel a booking, refund eligibility and timelines, non-refundable amounts, rescheduling, no-shows and trips cancelled by us.",
  updated: "11 December 2026",
  intro: [
    `Travel plans change — for personal reasons, and because Himalayan weather does not consult anyone. This policy sets out what happens in each case: when you cancel, when we have to, and what is refundable in both. It forms part of the Terms & Conditions and applies to every booking made with ${site.name}.`,
  ],
  sections: [
    {
      id: "how-to-cancel",
      title: "How to submit a cancellation request",
      blocks: [
        {
          kind: "text",
          text:
            "A cancellation must be in writing, by email, from the person who made the booking. This is not bureaucracy for its own sake: a cancellation is dated from the moment it reaches us, and only email gives both sides the same timestamp if there is ever a question about which slab applied.",
        },
        {
          kind: "pairs",
          intro: "Send it to:",
          items: [
            { label: "Email", text: EMAIL_LABEL },
            {
              label: "Include",
              text: "Your booking reference, the trip and departure date, the names of the travellers being cancelled, and a contact number.",
            },
          ],
        },
        {
          kind: "list",
          intro: "What happens next:",
          items: [
            "We acknowledge the request and confirm the date it was received.",
            "We tell you which deduction applies and what is refundable, before anything is processed.",
            "The refund or credit note is issued as set out below.",
          ],
        },
        {
          kind: "note",
          tone: "warn",
          text:
            "A cancellation sent only by WhatsApp message, phone call or social media is not registered. Call us by all means — but send the email as well, and treat the email's timestamp as the one that counts.",
        },
      ],
    },
    {
      id: "cancellation-by-you",
      title: "Cancellation by you",
      blocks: [
        {
          kind: "text",
          text:
            "What is deducted depends on how long before departure the cancellation reaches us. The closer to departure, the more of the trip we have already paid for — hotel nights, permits and vehicles are committed well in advance and are not returned to us.",
        },
        {
          kind: "table",
          intro: "Trips of three days or more, including Spiti group trips, self-drive expeditions and private journeys:",
          columns: ["Notice before departure", "Deduction", "Refundable"],
          rows: [
            ["45 days or more", "10%", "90%"],
            ["30 – 44 days", "25%", "75%"],
            ["15 – 29 days", "40%", "60%"],
            ["7 – 14 days", "60%", "40%"],
            ["Less than 7 days, or no-show", "100%", "Nil"],
          ],
          note: "Percentages apply to the total trip cost. The booking amount sits inside the deduction, not on top of it — so at 45 days' notice you lose 10% of the trip cost in total, not 10% plus the booking amount.",
        },
        {
          kind: "table",
          intro: "Weekend group trips shorter than three days:",
          columns: ["Notice before departure", "Deduction", "Refundable"],
          rows: [
            ["15 days or more", "25%", "75%"],
            ["7 – 14 days", "50%", "50%"],
            ["Less than 7 days, or no-show", "100%", "Nil"],
          ],
          note: "Short trips are held to a tighter schedule than long ones, because the whole trip is booked inside the window a long trip would still be refundable in.",
        },
        {
          kind: "note",
          tone: "warn",
          text:
            "Which row applies is decided by the date your email reaches us, not the date you decided to cancel or the date we reply. A cancellation that arrives on day 45 is treated as 45 days; one that arrives on day 44 is not.",
        },
      ],
    },
    {
      id: "non-refundable",
      title: "What is never refundable",
      blocks: [
        {
          kind: "list",
          tone: "cross",
          intro: "Regardless of when you cancel:",
          items: [
            "The booking amount. It is what secures your seat or vehicle and is committed to suppliers immediately, and it is strictly non-refundable on every trip. In exceptional cases it may be converted to a credit note instead — that is at our discretion and is not something you can require of us.",
            "Any amount already paid to a third party in your name and not recoverable — a bus, train or flight ticket, or a permit fee.",
            "Payment gateway charges on the original payment — 2.5% plus GST — are deducted from any refund or credit note. This deduction is waived where you paid by UPI.",
            "Insurance premiums, visa fees or anything else paid to an authority rather than to us.",
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "Still to confirm before launch: the booking amount itself, per trip type. The rules around it on this page are settled; the figure is not.",
        },
      ],
    },
    {
      id: "refund-processing",
      title: "How a refund is processed",
      blocks: [
        {
          kind: "list",
          items: [
            "A refund goes back to the account or instrument the payment came from. We cannot redirect it to a different account.",
            "We confirm the refundable amount in writing before processing it, so you see the calculation rather than just the credit.",
            "Once we release it, how long it takes to appear is up to your bank or payment provider, not us.",
          ],
        },
        {
          kind: "table",
          columns: ["Stage", "Timeline"],
          rows: [
            ["We confirm the refundable amount", "Within 2 working days of the cancellation being approved"],
            ["We issue a credit note", "By email, within 2 working days of approval"],
            ["We release a cash refund, where one is due", "Within 7 working days of confirming the amount"],
            ["Credit appears in your account", "As per your bank — typically outside our control"],
          ],
          note: "The last line is stated honestly rather than promised, because bank settlement is not ours to commit to once the money has left us.",
        },
      ],
    },
    {
      id: "cancellation-by-us",
      title: "Cancellation or change by us",
      blocks: [
        {
          kind: "text",
          text:
            "We plan departures months ahead and we do not cancel lightly. When we do, it is for one of two reasons.",
        },
        {
          kind: "pairs",
          items: [
            {
              label: "The departure did not fill",
              text: "A group trip needs a minimum number of travellers to run. If it does not reach that, we will tell you as early as we can and offer you a place on another departure, the same trip run privately at a revised cost, or a full refund of everything you have paid us. The choice is yours.",
            },
            {
              label: "Force majeure",
              text: "Snow, landslide, flooding, a closed pass, a strike, civil unrest, a government restriction or a public health measure. Where an event beyond our control stops a trip, the options below apply.",
            },
          ],
        },
        {
          kind: "list",
          intro: "If a trip is called off for force majeure before departure, we will offer:",
          items: [
            "A place on an alternative departure of the same trip, or",
            "A credit note for the full amount you paid, valid for 12 months from the original departure date.",
            "A cash refund is not offered where the cause is force majeure. Those two options are the remedy, and we would rather say so here than leave you expecting a third.",
          ],
        },
        {
          kind: "note",
          tone: "info",
          text:
            "This is the one clause worth reading twice before you book a winter departure. A closed pass is the likeliest reason a Spiti trip does not run, and in that case what you get back is a seat on another date or a credit note — not money.",
        },
        {
          kind: "text",
          text:
            "If a trip starts and then cannot be completed — a pass closes behind us, a road washes out — the stays, vehicles and crew for the whole trip have already been paid for and cannot be recovered. No refund is due for the unused part, and additional costs of getting home are the traveller's own. This is the clearest argument for travel insurance on any winter Himalayan trip.",
        },
      ],
    },
    {
      id: "rescheduling",
      title: "Rescheduling instead of cancelling",
      blocks: [
        {
          kind: "text",
          text:
            "Moving to a different departure of the same trip is usually better for both of us than cancelling, and we will try to make it work.",
        },
        {
          kind: "list",
          items: [
            "Rescheduling is subject to availability on the departure you want.",
            "The booking must be paid in full before it can be moved.",
            "Where the new departure costs more — a peak date, a different season — the difference is payable.",
            "Any supplier charge caused by the change is payable at actuals.",
            "A request to reschedule must reach us at least 7 days before the original departure, and counts as a cancellation if it arrives later.",
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "Still to confirm before launch: any fee for rescheduling, and whether a booking can be moved more than once.",
        },
      ],
    },
    {
      id: "partial-cancellation",
      title: "Partial cancellations and traveller replacement",
      blocks: [
        {
          kind: "list",
          intro: "If some of your group cancels and the rest still travel:",
          items: [
            "The cancellation slab above applies to the travellers being cancelled.",
            "Room sharing is recalculated for whoever remains. Two travellers left in a room quoted on triple-sharing will be re-quoted, and the difference is payable — the room costs what it costs.",
            "We will show you the revised cost before confirming the change.",
          ],
        },
        {
          kind: "list",
          intro: "You may also transfer a confirmed place to someone else instead of cancelling:",
          items: [
            "The booking must be paid in full.",
            "The request must reach us at least 7 days before departure.",
            "The replacement traveller must meet the same fitness and document requirements, and send their ID in time for permits.",
            "A place cannot be transferred where transport is ticketed in the original traveller's name — a bus, train or flight ticket is not transferable.",
            "Any re-booking or name-change charge is payable at actuals.",
          ],
        },
      ],
    },
    {
      id: "no-show",
      title: "No-shows, late arrivals and leaving early",
      blocks: [
        {
          kind: "list",
          tone: "cross",
          intro: "No refund, credit or reschedule is available where:",
          items: [
            "A traveller does not arrive at the reporting point on the departure date.",
            "A traveller arrives after the group has departed and misses part of the trip.",
            "A traveller leaves the trip part-way through, for any reason — including illness or a personal emergency.",
            "A traveller is removed from the trip under the conduct terms.",
          ],
        },
        {
          kind: "text",
          text:
            "If you decide to leave a trip midway, tell the trip captain rather than simply going. We will help you get to a point where onward travel is possible and safe, but the arrangements and their cost are yours, and we may ask you to wait until there is a safe way to do it.",
        },
        {
          kind: "note",
          tone: "info",
          text:
            "This is the gap travel insurance exists to cover. For illness, injury or a family emergency, a policy will usually do what this page cannot.",
        },
      ],
    },
    {
      id: "exceptional-circumstances",
      title: "Exceptional circumstances",
      blocks: [
        {
          kind: "text",
          text:
            "The slabs above are the rule, and a rule applied evenly is fairer than one bent case by case. That said, we will look at a genuinely exceptional situation — a bereavement, a serious medical emergency, a traveller hospitalised days before departure — and see what can be recovered from our suppliers.",
        },
        {
          kind: "list",
          items: [
            "Write to us with the circumstances and any supporting document.",
            "We will ask our suppliers what can be released and tell you honestly what came back.",
            "Anything offered in such a case is at our discretion and does not set a precedent for other bookings.",
          ],
        },
      ],
    },
    {
      id: "conduct",
      title: "Requests we will decline",
      blocks: [
        {
          kind: "list",
          intro:
            "We will decline a cancellation, refund or replacement request where a traveller:",
          items: [
            "Uses abusive or threatening language toward our team or our suppliers.",
            "Misrepresents what was agreed, or alters a message or document to support a claim.",
            "Attempts to force an outcome through public pressure or threats rather than by raising it with us.",
          ],
        },
        {
          kind: "text",
          text:
            "Everything on this page is available to anyone who asks for it plainly. Decisions on refunds, credit notes and replacements rest with us and are made in line with the terms stated here.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact us about a cancellation",
      blocks: [
        {
          kind: "pairs",
          items: [
            { label: "Email (required for a cancellation)", text: EMAIL_LABEL },
            { label: "Phone", text: PHONE_LABEL },
            { label: "Office", text: ADDRESS },
            { label: "Hours", text: `${businessHours.short} — a cancellation email is dated when it arrives, not when we read it` },
          ],
        },
      ],
    },
  ],
  closing: {
    title: "Need to cancel or move a booking?",
    text:
      "Email us as early as you can — the date your request reaches us is the date it is assessed on, and a day can make a difference to what is refundable.",
  },
};
