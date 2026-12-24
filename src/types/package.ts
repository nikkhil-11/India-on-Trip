import type { IconName } from "@/components/ui/Icon";

/**
 * "Year-Round" is for a destination that is not sold by season — Kerala runs
 * the same itinerary all year, so a Winter/Summer badge on it would be a claim
 * the operator never made.
 */
export type Season = "Winter" | "Summer" | "Year-Round";

/** One card in a package / destination / weekend-trip row. */
export type PackageCardItem = {
  title: string;
  /**
   * Short label for narrow lists — the footer's package column, where a full
   * title wraps to two lines and the column stops scanning as a list.
   *
   * Only for places that have already established the destination: the footer
   * sets it in the column heading, so "Winter Self-Drive" is unambiguous
   * there and would not be on a card. Cards, trip pages and enquiry
   * pre-fills all keep `title`. Omit it and callers fall back to `title`.
   */
  shortTitle?: string;
  season?: Season;
  /** e.g. "Group Trip", "Self-Drive", "Private". */
  type?: string;
  typeIcon?: IconName;
  /** Yellow duration badge, or "Flexible Plans" on private trips. */
  badge?: string;
  /**
   * Lowest per-person rate, shown under the title as "From ₹17,999".
   *
   * This replaced the route line: a card's job in a grid is to let someone
   * compare trips, and price is what they compare on. The full route is one
   * click away on the trip page, where it has room to be read properly.
   *
   * Per person, and only ever a rate the trip data actually carries — never a
   * per-vehicle figure, which would undercut the real cost of joining. `null`
   * renders the visible ₹[Price] placeholder rather than hiding the line, so
   * an unpriced card reads as unfinished instead of free.
   */
  priceFrom?: number | null;
  /**
   * Replaces the "per person + GST" line beside the price, for a trip that is
   * not sold per head or whose GST treatment is unconfirmed — the honeymoon
   * package reads "per couple". Must agree with the trip's `pricing.unit`;
   * `trips/index.ts` checks that at build time.
   */
  priceSuffix?: string;
  /**
   * Where the trip starts and ends — the two stops a traveller plans their own
   * travel around, which is why these two are on the card and the stops in
   * between are not.
   *
   * Both `null` renders a visible [Route] placeholder, the same convention as
   * the [Duration] badge: a card with no itinerary behind it should look
   * unfinished rather than look like a trip from nowhere.
   */
  startPoint?: string | null;
  endPoint?: string | null;
  href: string;
  /** Path under /public. Omitted until real photography lands. */
  image?: string;
};

/** Weekend getaway card (2N/3D and 3N/4D rows). */
export type WeekendTripItem = {
  title: string;
  duration: string;
  meta?: string;
  href: string;
  image?: string;
};

/** Tall destination card used by the Himachal and Domestic rows. */
export type DestinationItem = {
  title: string;
  text?: string;
  badge?: string;
  href: string;
  image?: string;
};
