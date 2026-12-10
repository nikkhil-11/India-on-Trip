import type { IconName } from "@/components/ui/Icon";
import {
  domesticDestinations,
  himachalDestinations,
  spitiPackages,
  weekendTrips2N3D,
  weekendTrips3N4D,
} from "./packages";

/**
 * About Us content.
 *
 * Written to the same rule as the trip data: nothing here is invented. Where a
 * fact about the business is not confirmed it stays a visible bracketed
 * placeholder, so the page reads as finished without claiming a founding year,
 * a traveller count or an award the business may not hold. The checklist in
 * `README.md` tracks every one of them.
 */

export const aboutPage = {
  eyebrow: "About IndiaOnTrip",
  title: "The mountains, planned by people who drive them",
  lede:
    "IndiaOnTrip runs group trips, 4x4 self-drive expeditions and private journeys through Spiti Valley, Himachal and the rest of India — from an office in Mohali, Punjab, a day's drive from the roads we sell.",
} as const;

/**
 * Mission and vision. Deliberately about how the trips are run rather than
 * how big the company is, because the first is true today and the second is
 * not something we can state yet.
 */
export const missionVision: { icon: IconName; label: string; title: string; text: string }[] = [
  {
    icon: "compass",
    label: "Our mission",
    title: "Trips you can judge before you pay for them",
    text:
      "Every itinerary we publish says where you sleep, how far you drive each day, which meals are covered and what is not included — before any money changes hands. A traveller who knows what the day looks like arrives ready for it, and that is most of what makes a high-altitude trip go well.",
  },
  {
    icon: "mountain",
    label: "Our vision",
    title: "Himalayan travel that holds up in winter",
    text:
      "We want to be the operator people trust with the harder half of the year — frozen Spiti, snow-bound passes, roads that change with the weather. That means building routes around what is actually drivable in the season, not around what sells best in a brochure.",
  },
];

/**
 * How we work. Six commitments, each one a thing the site already does or the
 * trips already include — none of them an aspiration dressed up as a fact.
 */
export const coreValues: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "route",
    title: "We travel the routes we sell",
    text:
      "Our Spiti itineraries are built from the roads, stays and fuel stops we use ourselves — including the stretches where there is no fuel for 200 km.",
  },
  {
    icon: "shield",
    title: "Altitude taken seriously",
    text:
      "Acclimatisation is planned into the day order rather than left to luck, and a trip captain travels with every group departure.",
  },
  {
    icon: "tag",
    title: "Costs stated upfront",
    text:
      "Inclusions, exclusions and what the quoted price covers are published on each trip page. No price is confirmed to you in conversation and then revised at booking.",
  },
  {
    icon: "sliders",
    title: "Plans that bend to the group",
    text:
      "Dates, pace, stays and vehicle can all be adjusted on a private trip. If a fixed departure does not suit you, we will quote the same route privately.",
  },
  {
    icon: "leaf",
    title: "Light footprint in small villages",
    text:
      "Spiti's villages are tiny and their water comes from glacier melt. We keep groups small, carry waste back out, and stay with local homestays and hotels where we can.",
  },
  {
    icon: "headset",
    title: "Reachable while you are out there",
    text:
      "Enquiries come to a person, not a ticket queue, and the same team is on the phone while your trip is running.",
  },
];

/**
 * Our story. The founding year and the operating history are the two facts a
 * visitor most wants here and the two we cannot yet state, so both are
 * bracketed rather than guessed.
 */
/**
 * Counted from the card data rather than typed, so the one real number on the
 * page cannot drift out of step with the packages actually listed.
 */
const TRIPS_ON_SALE =
  spitiPackages.length +
  himachalDestinations.length +
  weekendTrips2N3D.length +
  weekendTrips3N4D.length +
  domesticDestinations.length;

export const story = {
  eyebrow: "Our story",
  title: "How IndiaOnTrip started",
  paragraphs: [
    "IndiaOnTrip began in [Founding year — confirm] as [a short account of how the company started — confirm with the owner]. The first trips were [first routes run — confirm], and the work has stayed in the same place since: Himachal's high country, and Spiti in particular.",
    "Spiti is still the centre of what we do. We run it in both seasons — the summer circuit over Kunzum, and the winter route in through Kinnaur when the pass is shut — as fixed-departure group trips, as 4x4 self-drive convoys for people who would rather have their own wheel in their hands, and as private trips for families and groups who want the route to themselves.",
    "Around that sit the shorter trips: weekend group departures into Himachal, and longer domestic journeys to Ladakh, Kashmir, Rajasthan and Kerala. Different places, same approach — a written plan, a stated cost, and someone on the phone while you are travelling.",
  ],
  /**
   * The numbers a traveller looks for on an About page. Left as placeholders
   * on purpose: an invented traveller count is the single most common piece of
   * fiction on a travel site, and it is checkable.
   */
  stats: [
    { label: "Operating since", value: "[Year — confirm]" },
    { label: "Travellers hosted", value: "[Confirm]" },
    { label: "Departures run", value: "[Confirm]" },
    { label: "Trips on sale today", value: `${TRIPS_ON_SALE}` },
  ],
} as const;

/**
 * Who a traveller actually deals with. Roles rather than named people, because
 * the roles are real — a trip captain is an inclusion on the group trips — and
 * the team profiles are not written yet.
 */
export const expertise: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "chat",
    title: "The travel desk",
    text:
      "Answers your enquiry, builds the quote, and stays your contact until you leave. One person per booking rather than whoever picks up.",
  },
  {
    icon: "flag",
    title: "Trip captains",
    text:
      "Travel with each group departure — route calls, stay check-ins, timings and the day's briefing. Included in the group trip cost.",
  },
  {
    icon: "car",
    title: "Drivers and lead vehicles",
    text:
      "Hill-experienced drivers on group trips; on self-drive expeditions an expedition lead vehicle runs with the convoy and carries recovery support.",
  },
  {
    icon: "store",
    title: "On-ground partners",
    text:
      "Hotels, homestays and local operators we use repeatedly in Spiti, Kinnaur and Lahaul, so a late arrival or a changed route is a phone call rather than a problem.",
  },
];

/**
 * The closing CTA. Phrased as an enquiry, never as a booking — the site takes
 * no payment, which is the one promise it has always kept.
 */
export const aboutCta = {
  title: "Tell us where you want to go",
  text:
    "Send us your dates and group size. You will get a plan, what it includes and what it costs — and nothing is confirmed until you say so.",
} as const;
