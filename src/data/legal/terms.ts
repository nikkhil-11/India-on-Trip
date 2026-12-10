import { ADDRESS, EMAIL_LABEL, PHONE_LABEL, businessHours, site } from "@/data/site";
import type { LegalDocument } from "@/types/legal";

/**
 * Terms & Conditions.
 *
 * Adapted from the structure of the reference operator's terms, but written for
 * what this business actually sells: fixed-departure group trips, 4x4 self-drive
 * expeditions and private journeys in Himachal, Ladakh and the rest of India.
 *
 * Two rules shaped the copy. Nothing is invented: no deposit percentage, no
 * deadline, no jurisdiction clause and no minimum age appears as a settled
 * figure, because every one of those is a term a traveller could be held to.
 * And nothing is promised that the site does not already do — this website
 * takes no payment and holds no account, so there is no payment-gateway or
 * account-registration clause pretending otherwise.
 */
export const termsConditions: LegalDocument = {
  href: "/terms-conditions",
  title: "Terms & Conditions",
  eyebrow: "The terms you book under",
  lede:
    "What you are agreeing to when you confirm a trip with us — and what we are agreeing to in return. Worth ten minutes before you pay anything.",
  metaTitle: "Terms & Conditions",
  metaDescription:
    "The terms that apply to a booking with IndiaOnTrip: confirmation, pricing, traveller responsibilities, itinerary changes, liability, force majeure and dispute resolution.",
  updated: "[Effective date — confirm]",
  intro: [
    `These Terms & Conditions govern every booking made with ${site.name} ("we", "us", "the company"). By confirming a booking you ("you", "the traveller") accept them for yourself and for every traveller named on that booking, including any minor travelling with you.`,
    "Read them alongside the trip page for the journey you are booking. Where the two differ, the trip page's stated inclusions, exclusions and itinerary are the specific terms for that trip, and these are the general ones.",
  ],
  sections: [
    {
      id: "acceptance",
      title: "Acceptance of these terms",
      blocks: [
        {
          kind: "text",
          text:
            "Sending an enquiry puts you under no obligation. These terms begin to apply at the point you confirm a booking — that is, when you accept a quote and pay towards it.",
        },
        {
          kind: "note",
          tone: "info",
          text:
            "This website takes no payment and holds no traveller account. There is nothing to register for, and nothing on this site can commit you to a trip. Everything is agreed in the conversation that follows your enquiry.",
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: the registered legal entity these terms are issued by, and whether its name should appear in place of the brand name throughout.",
        },
      ],
    },
    {
      id: "booking-and-confirmation",
      title: "Booking and confirmation",
      blocks: [
        {
          kind: "list",
          intro: "How a booking comes into existence:",
          items: [
            "You send an enquiry. We reply with the itinerary, what is included, what is not, the cost and the seats or vehicles available.",
            "You accept and pay the booking amount for that trip.",
            "We issue a written confirmation — a message, an email or an invoice. The booking exists from that confirmation, and not before.",
          ],
        },
        {
          kind: "list",
          intro: "Until that confirmation is issued we may:",
          items: [
            "Decline a booking request, for any reason, with the booking amount returned in full.",
            "Revise the quoted price if a cost underlying it has changed.",
            "Withdraw a departure that has not reached the group size it needs to run.",
          ],
        },
        {
          kind: "text",
          text:
            "Check your confirmation when it arrives. Names, dates, the departure, the occupancy and the pick-up point are all on it, and a correction is far easier before anything is booked with a supplier than after.",
        },
      ],
    },
    {
      id: "pricing-and-payments",
      title: "Pricing and payments",
      blocks: [
        {
          kind: "list",
          intro: "Before your booking is confirmed, a quoted price can move with:",
          items: [
            "Fuel and transport costs.",
            "Hotel, homestay or campsite rates.",
            "Government taxes, levies and permit fees.",
            "Seasonal demand on a particular departure.",
          ],
        },
        {
          kind: "text",
          text:
            "Once a trip is confirmed and paid in full, the price is fixed. We will not come back for more. Where a balance is still outstanding, a revised price may apply to that balance — and if it does, we will tell you before taking it rather than adjusting the figure quietly.",
        },
        {
          kind: "list",
          intro: "What a quoted price does and does not cover:",
          items: [
            "The inclusions and exclusions on the trip page are the definitive list for that trip. Read both — the exclusions matter more.",
            "Anything personal is yours: meals not listed, entry fees not listed, tips, laundry, phone and data, and anything bought on the road.",
            "Travel insurance is not included in any trip we sell. We strongly recommend arranging it, particularly for high-altitude and winter journeys.",
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: the booking amount per trip, the balance due date, accepted payment modes, and whether GST is charged on top of the quoted cost or included in it. These are deliberately left blank rather than filled with a typical industry figure.",
        },
      ],
    },
    {
      id: "medical-fitness",
      title: "Medical fitness and special requirements",
      blocks: [
        {
          kind: "text",
          text:
            "Mountain trips involve long road days, thin air, cold, basic facilities in places, and weather that does not negotiate. Spiti in winter crosses ground above 3,500 m where help is hours away. You are booking a journey, not a resort stay.",
        },
        {
          kind: "list",
          intro: "By booking you confirm that:",
          items: [
            "You are physically and mentally fit for the trip as described on its page.",
            "You have told us about any medical condition, medication or allergy that could matter on the road — in writing, before departure.",
            "You accept responsibility for your own health during the trip.",
          ],
        },
        {
          kind: "list",
          intro: "What we can and cannot do:",
          items: [
            "We are not medically qualified and will not give medical advice. Ask your own doctor about altitude, and do it before you book, not the week before you travel.",
            "We may ask for a doctor's fitness certificate where a declared condition warrants it.",
            "We may decline participation, before or during a trip, where we judge that continuing would put you or the group at risk. On a remote route that judgement sits with the trip captain.",
          ],
        },
        {
          kind: "text",
          text:
            "Dietary needs, room preferences and similar requests are passed to our suppliers and are usually met, but they depend on what is available in small mountain villages and cannot be guaranteed.",
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: any pregnancy limit, minimum and maximum age per trip type, and whether a consent form is required for a minor travelling without a parent. Age and pregnancy limits are health decisions, so they need the owner's and a doctor's input rather than a figure copied from another operator.",
        },
      ],
    },
    {
      id: "documents",
      title: "Identification and documents",
      blocks: [
        {
          kind: "list",
          intro: "Every traveller must carry original government photo identification:",
          items: [
            "Indian nationals: Aadhaar, PAN, Voter ID or a driving licence.",
            "Foreign nationals: passport and a valid Indian visa.",
            "Self-drive expeditions: a valid driving licence, and the vehicle's registration and insurance papers for the driver's own vehicle.",
          ],
        },
        {
          kind: "text",
          text:
            "Inner Line Permits for restricted areas are issued against an original ID, and a photocopy will not do. Where permits are included in a trip we arrange them, and we may ask for scans in advance so they are ready before you arrive. Hotel check-ins in Himachal also require ID.",
        },
        {
          kind: "list",
          tone: "cross",
          intro: "We cannot help with, and are not responsible for:",
          items: [
            "A permit refused because the ID produced was invalid, expired or not in the traveller's name.",
            "A visa that is delayed or declined.",
            "A missed departure caused by missing documents.",
          ],
        },
      ],
    },
    {
      id: "traveller-responsibilities",
      title: "Your responsibilities on the trip",
      blocks: [
        {
          kind: "list",
          intro: "We ask that you:",
          items: [
            "Reach the reporting point at the stated time. A group departure cannot wait indefinitely for one traveller.",
            "Follow local laws and respect local custom. Spiti's monasteries are working places of worship, not viewpoints.",
            "Look after your own luggage, documents, cash and devices.",
            "Treat your fellow travellers, the drivers and the hosts decently.",
            "Follow safety instructions, particularly about altitude, river crossings, snow and night driving.",
          ],
        },
        {
          kind: "list",
          tone: "cross",
          intro: "We are not responsible for:",
          items: [
            "Belongings lost, stolen or left behind.",
            "Loss or injury arising from your own negligence, or from ignoring an instruction given for your safety.",
            "Consequences of consuming alcohol or any prohibited substance during the trip.",
          ],
        },
      ],
    },
    {
      id: "authority-on-tour",
      title: "Authority on the road, and conduct",
      blocks: [
        {
          kind: "text",
          text:
            "On matters of safety, route and timing, the decision of the trip captain, expedition lead or driver is final. They know the road in front of the vehicle and they are the ones who have to get everyone off it before dark.",
        },
        {
          kind: "list",
          intro: "We may remove a traveller from a trip, without refund, for:",
          items: [
            "Behaviour that threatens the safety of the group, the crew or themselves.",
            "Harassment, abuse or conduct that makes the trip unpleasant for other travellers.",
            "Intoxication that cannot be managed safely on a mountain road, or use of a prohibited substance.",
            "Refusing a safety instruction after being asked twice.",
          ],
        },
        {
          kind: "text",
          text:
            "Where that happens, onward travel, accommodation and transport home are at the traveller's own cost. We will not leave anyone in an unsafe place — removal happens at the next town where it can be done safely.",
        },
      ],
    },
    {
      id: "itinerary-changes",
      title: "Changes to an itinerary",
      blocks: [
        {
          kind: "text",
          text:
            "Himalayan itineraries are plans, not timetables. Snow closes passes, landslides shut roads for a day or a week, and a river crossing that was fine in the morning may not be by afternoon. Flexibility is part of what you are booking.",
        },
        {
          kind: "list",
          intro: "So we may, without prior notice:",
          items: [
            "Reverse or re-order the days of an itinerary.",
            "Change a route where the planned one is unsafe, closed or impassable.",
            "Substitute a stay of a similar standard where the planned one cannot be used.",
            "Shorten or drop a sightseeing stop where time or conditions do not allow it.",
          ],
        },
        {
          kind: "text",
          text:
            "We will tell you as soon as a change is decided and explain why. Where a change adds cost — an extra night off-route, a longer transfer, a different vehicle — that cost is shared across the affected travellers at actuals, and we will show you what it is before committing to it.",
        },
        {
          kind: "list",
          intro: "If you want to change your own booking:",
          items: [
            "A change of departure date, occupancy or traveller name is subject to availability and to what our suppliers allow.",
            "Transport booked in a named traveller's name — a bus, train or flight ticket — usually cannot be transferred at all.",
            "Any supplier charge or fare difference arising from the change is yours.",
          ],
        },
      ],
    },
    {
      id: "cancellation-and-refunds",
      title: "Cancellation and refunds",
      blocks: [
        {
          kind: "text",
          text:
            "Cancellation, refund eligibility, rescheduling, no-shows and what happens when we have to call a trip off are all set out in full on a page of their own, so there is one authoritative version of them rather than two that can drift apart.",
        },
        {
          kind: "note",
          tone: "info",
          text:
            "See the Cancellation & Refund Policy, linked at the foot of this page. It forms part of these terms.",
        },
      ],
    },
    {
      id: "unused-services",
      title: "Services not used",
      blocks: [
        {
          kind: "text",
          text:
            "Our suppliers are paid in advance for the whole trip, so a meal, a night or a transfer you do not take is a cost we have already met. Nothing unused is refunded or exchanged, whether you chose not to take it or circumstances prevented you.",
        },
        {
          kind: "list",
          items: [
            "A late arrival that misses the start of a trip.",
            "An early departure, for any reason.",
            "A sightseeing stop, activity or meal you skip.",
            "A night spent elsewhere rather than at the booked stay.",
          ],
        },
      ],
    },
    {
      id: "third-party-services",
      title: "Third-party suppliers",
      blocks: [
        {
          kind: "text",
          text:
            "We plan and run the trip, and we select the suppliers who deliver parts of it: hotels and homestays, transport operators and drivers, local guides, campsite and activity operators. They are independent businesses, not our employees.",
        },
        {
          kind: "list",
          intro:
            "We choose them carefully and work with the same ones repeatedly, which is the best protection we can offer. But we do not control their day-to-day operations and cannot accept liability for:",
          items: [
            "Their own acts, errors or omissions.",
            "A standard of service below what they led us to expect.",
            "Their safety practices, beyond our own checks and our choice not to use them again.",
          ],
        },
        {
          kind: "text",
          text:
            "Anything you arrange directly with a supplier or local operator during the trip — an extra activity, a room upgrade, a separate taxi — is a contract between you and them, on their terms, and outside this agreement.",
        },
      ],
    },
    {
      id: "acceptance-of-risk",
      title: "Acceptance of risk",
      blocks: [
        {
          kind: "list",
          intro: "By booking an adventure or high-altitude trip, you acknowledge that:",
          items: [
            "Adventure travel carries inherent risks that careful planning reduces but cannot remove.",
            "Altitude affects people unpredictably, including people who have been fine at altitude before.",
            "Mountain roads, weather and remote terrain can cause delay, discomfort and hazard.",
            "Medical help in Spiti, Lahaul and comparable areas may be hours away, and evacuation can depend on weather.",
            "Standards of accommodation, food, sanitation and connectivity vary and are sometimes basic.",
          ],
        },
        {
          kind: "text",
          text:
            "You accept those risks voluntarily. We may ask you to sign a consent and risk acknowledgement before departure; where we do, it restates this section rather than adding to it.",
        },
      ],
    },
    {
      id: "liability",
      title: "Limits of our liability",
      blocks: [
        {
          kind: "text",
          text:
            "Where we are at fault, our liability to you is limited to the amount you paid us for the trip.",
        },
        {
          kind: "list",
          tone: "cross",
          intro: "We are not liable for:",
          items: [
            "Indirect or consequential loss — lost earnings, a missed onward connection booked separately, or a missed event.",
            "Loss of enjoyment arising from weather, road conditions or a change forced on us.",
            "Loss or damage caused by a third-party supplier, as set out above.",
            "Anything arising from information you did not disclose when you should have.",
          ],
        },
        {
          kind: "note",
          tone: "info",
          text:
            "Nothing in these terms limits any liability that cannot lawfully be limited, including liability for death or personal injury caused by our own negligence.",
        },
      ],
    },
    {
      id: "force-majeure",
      title: "Force majeure",
      blocks: [
        {
          kind: "list",
          intro:
            "We are not liable for a delay, change or cancellation caused by an event beyond our reasonable control, including:",
          items: [
            "Extreme weather, heavy snowfall, flooding, landslide or avalanche.",
            "Natural disaster, earthquake or fire.",
            "Road closure, bridge failure or a blocked pass.",
            "Strike, protest, curfew, civil unrest or war.",
            "Government order, permit suspension or travel restriction.",
            "Epidemic, pandemic, or a public health measure taken in response.",
            "Accident or mechanical failure that could not reasonably have been anticipated.",
          ],
        },
        {
          kind: "text",
          text:
            "What happens to your booking when one of these occurs — an alternative trip, a credit, or a refund — is set out in the Cancellation & Refund Policy. Additional personal expenses arising from such an event, such as extra nights or an alternative journey home, are yours.",
        },
      ],
    },
    {
      id: "environment",
      title: "Environmental conduct",
      blocks: [
        {
          kind: "text",
          text:
            "Spiti's villages are small, their water comes from glacier melt and there is no waste collection worth the name. What you carry in, you carry out.",
        },
        {
          kind: "list",
          intro: "On every trip we run:",
          items: [
            "Nothing is littered, and plastic is carried back out with the group.",
            "Water is used sparingly, especially in winter when supply is frozen.",
            "Wildlife is watched from a distance and never fed or followed.",
            "Monasteries, prayer walls and village property are treated as what they are, and photographs inside a shrine are taken only where permitted.",
          ],
        },
        {
          kind: "text",
          text:
            "Persistently ignoring this, after being asked, is treated under the conduct section above.",
        },
      ],
    },
    {
      id: "images-and-content",
      title: "Photographs, and this website's content",
      blocks: [
        {
          kind: "list",
          items: [
            "Itineraries, photographs, maps, text and design on this site are ours or licensed to us. Please do not reproduce them commercially without asking.",
            "Trip pages are kept current, but inclusions, routes and timings can change. The written confirmation you receive governs your booking, not a page you read earlier.",
            "A link to another website is not an endorsement of it.",
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: whether we may use photographs taken on a trip in our own marketing, and how a traveller opts out of appearing in them.",
        },
      ],
    },
    {
      id: "refusal-of-service",
      title: "Refusal of service",
      blocks: [
        {
          kind: "list",
          intro:
            "We may decline a booking, or decline to continue serving a traveller, where:",
          items: [
            "Required documents are missing, invalid or do not match the traveller.",
            "A declared or evident medical condition makes the trip unsafe for that traveller.",
            "Previous conduct on one of our trips gives us reason to.",
            "Continuing would put the group, the crew or the traveller at risk.",
          ],
        },
        {
          kind: "text",
          text:
            "Where we decline before confirming a booking, anything you have paid is returned in full. Where it happens during a trip, the conduct section above applies.",
        },
      ],
    },
    {
      id: "dispute-resolution",
      title: "Complaints and dispute resolution",
      blocks: [
        {
          kind: "list",
          intro: "If something goes wrong, this is the order that gets it fixed fastest:",
          items: [
            "Raise it with the trip captain or expedition lead while you are still on the trip. Most problems — a room, a meal, a timing — can be solved on the spot and cannot be solved afterwards.",
            "If it is not resolved there, write to us within 30 days of the trip ending, with the detail and anything supporting it.",
            "We will investigate and reply in writing.",
          ],
        },
        {
          kind: "text",
          text:
            "We would far rather settle a complaint directly than through a formal process, and we will say plainly when we think we got something wrong.",
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: whether an unresolved dispute goes to arbitration or straight to court, and the complaint window above. Thirty days is written as a placeholder and needs the owner's agreement.",
        },
      ],
    },
    {
      id: "governing-law",
      title: "Governing law and jurisdiction",
      blocks: [
        {
          kind: "text",
          text: `These terms are governed by the laws of India. ${site.name} operates from ${ADDRESS}.`,
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: the courts named as having exclusive jurisdiction. Our office is in SAS Nagar (Mohali), Punjab, so the courts there are the natural choice — but naming a forum is a legal decision, not a fact about the business, so it is not stated here until the owner confirms it.",
        },
      ],
    },
    {
      id: "updates-to-terms",
      title: "Changes to these terms",
      blocks: [
        {
          kind: "text",
          text:
            "We may update these terms. The version that applies to your booking is the one published when your booking was confirmed, and we will send it to you on request. Changes do not apply retrospectively to a trip already confirmed.",
        },
        {
          kind: "text",
          text:
            "If any part of these terms turns out to be unenforceable, the rest continues to apply.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact us about these terms",
      blocks: [
        {
          kind: "pairs",
          items: [
            { label: "Email", text: EMAIL_LABEL },
            { label: "Phone", text: PHONE_LABEL },
            { label: "Office", text: ADDRESS },
            { label: "Hours", text: `${businessHours.short} (email any time)` },
          ],
        },
      ],
    },
  ],
  closing: {
    title: "Not sure how a term applies to your trip?",
    text:
      "Ask before you book rather than after. We will tell you plainly what is covered, what is not, and where the risk sits.",
  },
};
