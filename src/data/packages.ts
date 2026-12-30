import type { DestinationItem, PackageCardItem, WeekendTripItem } from "@/types/package";
import { tripHref } from "./trip-slugs";

/**
 * Every card shown on the homepage and the Spiti Valley destination page.
 *
 * Durations are only stated where they have been confirmed; everywhere else a
 * visible `[Duration]` placeholder is used rather than a guess. Private trips
 * carry the yellow "Flexible Plans" badge instead of a duration.
 *
 * `priceFrom` is the lowest PER-PERSON rate in the trip's own data file, and
 * is asserted against it at build time in `trips/index.ts` — this file cannot
 * import the trips directly, because the trip files import back from here for
 * their related-trips rows.
 *
 * `startPoint` / `endPoint` are the first and last stop of the trip's own
 * `route` array, and are asserted against it by the same build-time check.
 *
 * Per-person is the load-bearing word. The self-drive expedition also has a
 * per-vehicle hire table starting at ₹38,000, which is lower than its ₹39,999
 * entry fee but buys a car rather than a place on the trip; showing it as the
 * "from" price would understate what joining actually costs.
 */

/** Enquiry link used by cards whose own page is not built yet. */
function enquiryHref(title: string): string {
  return `/contact?package=${encodeURIComponent(title)}`;
}

export const spitiPackages: (PackageCardItem & { slug: string })[] = [
  {
    slug: "winter-spiti-valley-group-trip",
    title: "Spiti Valley Winter Group Trip",
    shortTitle: "Winter Group Trip",
    season: "Winter",
    type: "Group Trip",
    typeIcon: "users",
    badge: "8N / 9D",
    /** Triple sharing, the lowest of the two occupancy rates. */
    priceFrom: 17999,
    startPoint: "Delhi",
    endPoint: "Delhi",
    href: tripHref("winter-spiti-valley-group-trip", "Spiti Valley Winter Group Trip"),
    image: "/images/packages/winter-spiti-valley-group-trip.webp",
  },
  {
    slug: "winter-spiti-valley-self-drive-expedition",
    title: "Spiti Valley 4x4 Winter Self-Drive Expedition",
    shortTitle: "Winter Self-Drive",
    season: "Winter",
    type: "Self-Drive",
    typeIcon: "car",
    badge: "7N / 8D",
    /** Expedition fee bringing your own 4x4. Vehicle hire is separate and per vehicle. */
    priceFrom: 39999,
    startPoint: "Chandigarh",
    endPoint: "Chandigarh",
    href: tripHref("winter-spiti-valley-self-drive-expedition", "Spiti Valley 4x4 Winter Self-Drive Expedition"),
    image: "/images/packages/winter-spiti-valley-self-drive-expedition.webp",
  },
  {
    slug: "winter-spiti-valley-private-trip",
    title: "Spiti Valley Winter Private Customized Trip",
    shortTitle: "Winter Private Trip",
    season: "Winter",
    type: "Private",
    typeIcon: "user",
    badge: "Flexible Plans",
    /** Six sharing, Chandigarh start — the cheapest cell in the rate card. */
    priceFrom: 20500,
    startPoint: "Delhi / Chandigarh",
    endPoint: "Delhi / Chandigarh",
    href: tripHref("winter-spiti-valley-private-trip", "Spiti Valley Winter Private Customized Trip"),
    image: "/images/packages/winter-spiti-valley-private-trip.webp",
  },
  {
    slug: "summer-spiti-valley-group-trip",
    title: "Spiti Valley Summer Group Trip",
    shortTitle: "Summer Group Trip",
    season: "Summer",
    type: "Group Trip",
    typeIcon: "users",
    badge: "8N / 9D",
    /** Delhi to Delhi, triple sharing. Joining at Shimla is ₹16,999 but starts elsewhere. */
    priceFrom: 17999,
    startPoint: "Delhi",
    endPoint: "Delhi",
    href: tripHref("summer-spiti-valley-group-trip", "Spiti Valley Summer Group Trip"),
    image: "/images/packages/summer-spiti-valley-group-trip.webp",
  },
  {
    slug: "summer-spiti-valley-self-drive-expedition",
    title: "Spiti Valley 4x4 Summer Self-Drive Expedition",
    shortTitle: "Summer Self-Drive",
    season: "Summer",
    type: "Self-Drive",
    typeIcon: "car",
    badge: "[Duration]",
    /** No trip data file yet. */
    priceFrom: null,
    startPoint: null,
    endPoint: null,
    href: tripHref("summer-spiti-valley-self-drive-expedition", "Spiti Valley 4x4 Summer Self-Drive Expedition"),
    image: "/images/packages/summer-spiti-valley-self-drive-expedition.webp",
  },
  {
    slug: "summer-spiti-valley-private-trip",
    title: "Spiti Valley Summer Private Customized Trip",
    shortTitle: "Summer Private Trip",
    season: "Summer",
    type: "Private",
    typeIcon: "user",
    badge: "Flexible Plans",
    /** No trip data file yet. */
    priceFrom: null,
    startPoint: null,
    endPoint: null,
    href: tripHref("summer-spiti-valley-private-trip", "Spiti Valley Summer Private Customized Trip"),
    image: "/images/packages/summer-spiti-valley-private-trip.webp",
  },
];

/** Related-trips rows: the Spiti line-up minus the trips being excluded. */
export function spitiPackagesExcept(titles: string[]): PackageCardItem[] {
  return spitiPackages.filter((item) => !titles.includes(item.title));
}

/**
 * Kerala. One written-up itinerary plus the open "tell us what you want"
 * card, which is the same `Kerala Tour` option the enquiry form already
 * carries — nothing here is a product the operator has not offered.
 *
 * Both card images are cropped to the 1000 x 560 package-card spec from the
 * operator's own "Explore Kerala with Houseboat" deck. They replaced three
 * crops of a single backwaters frame that the banner above them already uses
 * — the destination page was showing one photograph three times over.
 *
 * The houseboat card reuses the deck frame that also fills the trip page's
 * `kerala-houseboat-moored` gallery slot. The two never share a page:
 * `keralaPackagesExcept` drops this card from its own trip's related row, so
 * the only card beside that gallery is `Kerala Tour`.
 */
export const keralaPackages: (PackageCardItem & { slug: string })[] = [
  {
    slug: "explore-kerala-with-houseboat",
    title: "Explore Kerala with Houseboat",
    season: "Year-Round",
    type: "Private",
    typeIcon: "user",
    badge: "4N / 5D",
    /** The operator's itinerary publishes no rate card. */
    priceFrom: null,
    startPoint: "Cochin",
    endPoint: "Cochin",
    href: tripHref("explore-kerala-with-houseboat", "Explore Kerala with Houseboat (4N / 5D)"),
    image: "/images/packages/explore-kerala-with-houseboat.webp",
  },
  {
    slug: "kerala-tour",
    title: "Kerala Tour",
    type: "Private",
    typeIcon: "user",
    badge: "Flexible Plans",
    /** Quoted per enquiry; no published rate. */
    priceFrom: null,
    startPoint: null,
    endPoint: null,
    href: enquiryHref("Kerala Tour"),
    image: "/images/packages/kerala-tour.webp",
  },
];

/** Related-trips row on a Kerala trip page: the Kerala line-up minus itself. */
export function keralaPackagesExcept(titles: string[]): PackageCardItem[] {
  return keralaPackages.filter((item) => !titles.includes(item.title));
}

/**
 * Himachal, for the `/himachal` section page and the related-trips row on a
 * Himachal trip page. One written-up itinerary, the honeymoon package, plus
 * the two open cards the homepage's Himachal row already offers; those two
 * still route to the enquiry page until they have itineraries of their own.
 *
 * The honeymoon package is priced per couple, so its card says so instead of
 * the default "per person + GST", whose GST claim the source PDF never makes.
 */
export const himachalPackages: (PackageCardItem & { slug: string })[] = [
  {
    slug: "shimla-manali-honeymoon-package",
    title: "Shimla – Manali Romantic Honeymoon Package",
    shortTitle: "Shimla – Manali Honeymoon",
    season: "Year-Round",
    type: "Honeymoon",
    typeIcon: "heart",
    badge: "5N / 6D",
    /** Deluxe, Chandigarh to Chandigarh, per couple. */
    priceFrom: 25999,
    priceSuffix: "per couple",
    startPoint: "Delhi / Chandigarh",
    endPoint: "Delhi / Chandigarh",
    href: tripHref("shimla-manali-honeymoon-package", "Shimla – Manali Honeymoon Package (5N / 6D)"),
    /** Landscape crop of the operator deck's cover: a couple on a balcony over the valley. */
    image: "/images/packages/shimla-manali-honeymoon-package.webp",
  },
  {
    slug: "grand-himachal",
    title: "Grand Himachal",
    badge: "8N / 9D",
    /** No trip data file yet. */
    priceFrom: null,
    startPoint: null,
    endPoint: null,
    href: enquiryHref("Grand Himachal"),
    image: "/images/packages/himachal-grand-himachal.webp",
  },
  {
    slug: "himachal-private-customized-trip",
    title: "Himachal Private Customized Trip",
    type: "Private",
    typeIcon: "user",
    badge: "Flexible Plans",
    /** Quoted per enquiry; no published rate. */
    priceFrom: null,
    startPoint: null,
    endPoint: null,
    href: enquiryHref("Himachal Private Customized Trip"),
    image: "/images/packages/himachal-private-customized.webp",
  },
];

/** Related-trips row on a Himachal trip page: the Himachal line-up minus itself. */
export function himachalPackagesExcept(titles: string[]): PackageCardItem[] {
  return himachalPackages.filter((item) => !titles.includes(item.title));
}

export const himachalDestinations: DestinationItem[] = [
  {
    title: "Shimla – Manali",
    badge: "5N / 6D",
    text: "Colonial ridges, deodar forests and the Beas valley.",
    href: tripHref("shimla-manali-honeymoon-package", "Shimla – Manali Honeymoon Package (5N / 6D)"),
    image: "/images/packages/himachal-shimla-manali.webp",
  },
  {
    title: "Grand Himachal",
    badge: "8N / 9D",
    text: "A longer loop through Himachal's most loved hill country.",
    href: enquiryHref("Grand Himachal"),
    image: "/images/packages/himachal-grand-himachal.webp",
  },
  {
    title: "Private Customized Trip",
    badge: "Flexible Plans",
    text: "Your own vehicle and pace, planned around your group.",
    href: enquiryHref("Himachal Private Customized Trip"),
    image: "/images/packages/himachal-private-customized.webp",
  },
];

export const weekendTrips2N3D: WeekendTripItem[] = [
  {
    title: "Manali – Sissu – Kasol",
    duration: "2N / 3D",
    meta: "Beas valley, the Atal Tunnel and a riverside night.",
    href: enquiryHref("Manali – Sissu – Kasol (2N / 3D)"),
    image: "/images/packages/weekend-manali-sissu-kasol.webp",
  },
  {
    title: "McLeodganj – Triund",
    duration: "2N / 3D",
    meta: "Dharamshala's Tibetan quarter and the Triund ridge.",
    href: enquiryHref("McLeodganj – Triund (2N / 3D)"),
    image: "/images/packages/weekend-mcleodganj-triund.webp",
  },
  {
    title: "Jibhi – Jalori Tirthan",
    duration: "2N / 3D",
    meta: "Forest villages, Jalori Pass and the Tirthan river.",
    href: enquiryHref("Jibhi – Jalori Tirthan (2N / 3D)"),
    image: "/images/packages/weekend-jibhi-jalori-tirthan.webp",
  },
  {
    title: "Kasol – Kheerganga",
    duration: "2N / 3D",
    meta: "The Parvati valley trail up to Kheerganga.",
    href: enquiryHref("Kasol – Kheerganga (2N / 3D)"),
    image: "/images/packages/weekend-kasol-kheerganga.webp",
  },
  {
    title: "Chopta – Tungnath",
    duration: "2N / 3D",
    meta: "High meadows and the Tungnath temple trail.",
    href: enquiryHref("Chopta – Tungnath (2N / 3D)"),
    image: "/images/packages/weekend-chopta-tungnath.webp",
  },
  {
    title: "Solan – Churdhar",
    duration: "2N / 3D",
    meta: "Pine country and the climb to Churdhar.",
    href: enquiryHref("Solan – Churdhar (2N / 3D)"),
    image: "/images/packages/weekend-solan-churdhar.webp",
  },
];

export const weekendTrips3N4D: WeekendTripItem[] = [
  {
    title: "Shimla – Kalpa – Chitkul",
    duration: "3N / 4D",
    meta: "Into Kinnaur along the Sutlej to the Baspa valley.",
    href: enquiryHref("Shimla – Kalpa – Chitkul (3N / 4D)"),
    image: "/images/packages/weekend-shimla-kalpa-chitkul.webp",
  },
  {
    title: "Manali – Solang – Kasol",
    duration: "3N / 4D",
    meta: "Solang's slopes and the Parvati valley.",
    href: enquiryHref("Manali – Solang – Kasol (3N / 4D)"),
    image: "/images/packages/weekend-manali-solang-kasol.webp",
  },
  {
    title: "Jibhi – Tirthan – Kasol",
    duration: "3N / 4D",
    meta: "Great Himalayan National Park country.",
    href: enquiryHref("Jibhi – Tirthan – Kasol (3N / 4D)"),
    image: "/images/packages/weekend-jibhi-tirthan-kasol.webp",
  },
  {
    title: "McLeodganj – Triund – Bir",
    duration: "3N / 4D",
    meta: "Ridge walks and Bir's paragliding meadows.",
    href: enquiryHref("McLeodganj – Triund – Bir (3N / 4D)"),
    image: "/images/packages/weekend-mcleodganj-triund-bir.webp",
  },
];

export const domesticDestinations: DestinationItem[] = [
  {
    title: "Ladakh",
    text: "High passes, vast lakes and cliff-top monasteries.",
    href: enquiryHref("Ladakh Tour"),
    image: "/images/packages/domestic-ladakh.webp",
  },
  {
    title: "Kerala",
    text: "Backwaters, tea hills and the Malabar coast.",
    href: "/kerala",
    image: "/images/packages/domestic-kerala.webp",
  },
  {
    title: "Rajasthan",
    text: "Desert forts, lake palaces and old trading towns.",
    href: enquiryHref("Rajasthan Tour"),
    image: "/images/packages/domestic-rajasthan.webp",
  },
  {
    title: "Kashmir",
    text: "Valleys, lakes and meadows under the Himalaya.",
    href: enquiryHref("Kashmir Tour"),
    image: "/images/packages/domestic-kashmir.webp",
  },
];
