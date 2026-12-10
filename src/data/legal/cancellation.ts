import { ADDRESS, EMAIL_LABEL, PHONE_LABEL, businessHours, site } from "@/data/site";
import type { LegalDocument } from "@/types/legal";

/**
 * Cancellation & Refund Policy.
 *
 * Every refund percentage, deduction slab, processing timeline and gateway
 * charge on this page is a bracketed placeholder. That is deliberate and it is
 * the whole point of the page's design: a traveller can hold us to a number
 * printed here, so a plausible-looking slab copied from another operator is
 * the single most dangerous thing this site could ship. The reference
 * operator's own slab table is published with empty cells for the same reason.
 *
 * The structure, the rules that carry no number, and the process for
 * cancelling are all real and final. Only the figures wait on the owner.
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
  updated: "[Effective date — confirm]",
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
            ["45 days or more", "[Confirm]", "[Confirm]"],
            ["30 – 44 days", "[Confirm]", "[Confirm]"],
            ["15 – 29 days", "[Confirm]", "[Confirm]"],
            ["7 – 14 days", "[Confirm]", "[Confirm]"],
            ["Less than 7 days, or no-show", "[Confirm]", "[Confirm]"],
          ],
          note: "The notice periods above are a draft structure. Both the periods and every figure in the table need the owner's confirmation before this page goes live.",
        },
        {
          kind: "table",
          intro: "Weekend group trips shorter than three days:",
          columns: ["Notice before departure", "Deduction", "Refundable"],
          rows: [
            ["15 days or more", "[Confirm]", "[Confirm]"],
            ["7 – 14 days", "[Confirm]", "[Confirm]"],
            ["Less than 7 days, or no-show", "[Confirm]", "[Confirm]"],
          ],
          note: "Short trips are usually held to a tighter schedule than long ones, because the whole trip is booked inside the window a long trip would still be refundable in. The slabs themselves are to be confirmed.",
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "Nothing in these two tables has been filled in with a typical industry figure. An invented refund percentage on this page is a term a traveller could enforce against us, so each cell waits on the owner's own slabs.",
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
            "The booking amount. It is what secures your seat or vehicle and is committed to suppliers immediately. [Confirm whether the booking amount can be converted to a credit note instead]",
            "Any amount already paid to a third party in your name and not recoverable — a bus, train or flight ticket, or a permit fee.",
            "Payment gateway or transaction charges on the original payment. [Charge — confirm]",
            "Insurance premiums, visa fees or anything else paid to an authority rather than to us.",
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: the booking amount per trip type, whether it can become a credit note in exceptional cases, and the exact gateway charge and whether it is waived on UPI.",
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
            ["We confirm the refundable amount", "[Confirm]"],
            ["We release the refund or issue the credit note", "[Confirm]"],
            ["Credit appears in your account", "As per your bank — typically outside our control"],
          ],
          note: "The two timelines above are to be confirmed. The third is stated honestly rather than promised, because bank settlement is not ours to commit to.",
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
            "A credit note for the full amount you paid, valid for [validity period — confirm] from the original departure date, or",
            "[Whether a cash refund is offered in this case, and on what terms — confirm]",
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: whether a force-majeure cancellation gives a cash refund, a credit note, or a choice — and how long a credit note stays valid. Many operators give a credit note only; that is a commercial decision the owner has to make, not one to assume here.",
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
            "Where the new departure costs more — a peak date, a different season — the difference is payable.",
            "Any supplier charge caused by the change is payable at actuals.",
            "A request to reschedule must reach us at least [notice period — confirm] before the original departure, and counts as a cancellation if it arrives later.",
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: the notice period for a reschedule, any fee for it, and whether a booking can be rescheduled more than once.",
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
            "The request must reach us at least [notice period — confirm] before departure.",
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
