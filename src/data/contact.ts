import type { IconName } from "@/components/ui/Icon";

/**
 * Contact page content.
 *
 * The FAQs are adapted from the reference operator's set, rewritten for what
 * this business actually sells and — importantly — stripped of the figures it
 * publishes. Its FAQ quotes a 30/15-day refund ladder and a 24-hour booking
 * confirmation; neither is our policy, and neither has been confirmed, so the
 * answers here point at the policy pages rather than restating a number.
 */

export const contactPage = {
  eyebrow: "We're here to help",
  title: "Contact IndiaOnTrip",
  lede:
    "Tell us your dates and group size and we will come back with a plan, what it includes and what it costs. Enquiries only — no payment is taken on this site.",
} as const;

/**
 * The three things a visitor usually wants before they fill anything in. Each
 * is a real, working channel.
 */
export const contactPromises: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "headset",
    title: "A person, not a ticket queue",
    text: "One of our travel team picks up your enquiry and stays your contact through it.",
  },
  {
    icon: "tag",
    title: "A written cost before you decide",
    text: "You get the itinerary, the inclusions, the exclusions and the price in writing first.",
  },
  {
    icon: "lock",
    title: "Nothing taken on this page",
    text: "No card, no ID, no deposit. The form asks for a name and a number, and that is all.",
  },
];

/**
 * Frequently asked questions.
 *
 * Every answer is either checkable against this site or points at the policy
 * page that governs it. Where the real answer is a figure the owner has not
 * confirmed, the answer says where to find it rather than inventing it.
 */
export const contactFaqs: { q: string; a: string }[] = [
  {
    q: "How do I book a trip?",
    a: "Send an enquiry through the form here, on a trip page, or on WhatsApp. We reply with the itinerary, the departures with seats left, what is included and the full cost. If you want to go ahead, we confirm in writing and tell you what to pay and when. Nothing on this website takes a payment or commits you to anything.",
  },
  {
    q: "How quickly will I hear back?",
    a: "Enquiries reach our team straight away, by email and on WhatsApp. We answer within our working hours (Monday to Saturday, 10am to 7pm), usually the same day — and if your question needs us to check availability with a hotel or an operator, we will tell you that rather than leave you waiting.",
  },
  {
    q: "What is included in a trip package?",
    a: "It differs by trip, so each trip page carries its own inclusions and exclusions list — read both. Broadly: stays, the transport named for that trip, the meals listed, permits where they apply, and a trip captain on group departures. Flights or trains to the starting point, travel insurance, personal expenses and anything not listed are not included.",
  },
  {
    q: "Can I customise the itinerary?",
    a: "Yes. Every route we run as a fixed departure can also be run privately, with the dates, pace, stays and vehicle adjusted to your group. Pick 'Custom trip planning' as the subject, or choose the private version of the trip on the enquiry form, and tell us what you want changed.",
  },
  {
    q: "What is your cancellation policy?",
    a: "It is set out in full on the Cancellation & Refund Policy page, including how to cancel, what is refundable at each notice period, and what happens if we have to call a trip off for weather or a closed road. Read it before you book — the deduction depends on how far ahead you cancel.",
  },
  {
    q: "Do you provide travel insurance?",
    a: "No, and no trip we sell includes it. We strongly recommend arranging your own, particularly for winter and high-altitude journeys where a road closure or an evacuation is a real possibility. We are happy to say what a policy should cover for the trip you are booking.",
  },
  {
    q: "What documents do I need?",
    a: "An original government photo ID for every traveller — Aadhaar, PAN, Voter ID or a driving licence for Indian nationals; passport and visa for foreign nationals. Inner Line Permits for restricted areas are issued against an original ID and a photocopy will not do. Self-drive expeditions also need a valid licence plus the vehicle's registration and insurance papers.",
  },
  {
    q: "Is a Spiti trip suitable for me?",
    a: "Spiti means long road days, altitude above 3,500 m, cold, and basic facilities in places. Most reasonably fit people manage it well, but altitude affects people unpredictably — including people who have been fine at altitude before. Tell us about any medical condition when you enquire, and ask your own doctor about altitude before you book rather than the week before you travel.",
  },
  {
    q: "What happens if the weather turns?",
    a: "Itineraries change — a pass closes, a landslide blocks a road, a river crossing stops being safe. We re-route, and we tell you why. If a trip has to be cancelled or cut short for something beyond our control, the Cancellation & Refund Policy sets out what you are offered.",
  },
  {
    q: "Do you take payments on this website?",
    a: "No. There is no checkout, no saved card and no account to register for. Everything is agreed in the conversation that follows your enquiry, and you will only ever be asked to pay through a channel we confirm to you directly. If anything claiming to be us asks for a card number on a web page, it is not us.",
  },
];
