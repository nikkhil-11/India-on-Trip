import type { IconName } from "@/components/ui/Icon";
import type { PackageCardItem, Season } from "./package";

export type OccupancyId = "triple" | "double";

export type BatchStatus = "Available" | "Filling Fast" | "Sold Out";

export type TripBatch = {
  id: string;
  month: string;
  start: string;
  end: string;
  status: BatchStatus;
  /** Per-occupancy price overrides. Null until confirmed. */
  prices?: Partial<Record<OccupancyId, number>> | null;
};

export type ItineraryDayData = {
  n: number;
  title: string;
  summary: string;
  details: string[];
  drive: string;
  distance: string;
  stay: string;
  meals: string;
  media?: { src?: string; alt: string }[];
};

/**
 * The entire trip page renders from one of these objects. No trip component
 * contains trip-specific copy, so dropping a new data file into `data/trips/`
 * is all it takes to publish another itinerary.
 */
export type Trip = {
  title: string;
  slug: string;
  destination: string;
  destinationHref: string;
  shortName: string;
  season: Season;
  type: string;
  duration: string;

  route: string[];
  routeStops: { name: string; note: string }[];

  gallery: { src?: string; alt: string }[];

  facts: { icon: IconName; label: string; value: string }[];
  includedStrip: { icon: IconName; label: string }[];
  trust: string[];

  about: { heading: string; intro: string; more: string[] };
  highlights: string[];
  months: { name: string; temp: string; snow: string; text: string }[];
  places: { name: string; text: string; src?: string }[];
  altitude: { title: string; points: string[]; note: string };

  /** Empty string means "not uploaded yet" and the PDF button says so. */
  itineraryPdf?: string;
  days: ItineraryDayData[];

  inclusions: string[];
  exclusions: string[];

  pricing: {
    fromPrice: number | null;
    oldPrice: number | null;
    offer: string;
    /**
     * `note` qualifies a row whose price does not apply to every departure —
     * an occupancy sold on festive dates only, for example. It renders beside
     * the label so the table never quotes a rate without its condition.
     */
    occupancy: {
      id: OccupancyId;
      label: string;
      short: string;
      price: number | null;
      note?: string;
    }[];
    gst: string;
    booking: string;
    /**
     * What one price buys, e.g. "per couple" on a honeymoon package. Defaults
     * to "per person". The booking panel and sticky bar print it beside the
     * price, and `tripFromPrice` only counts `privateRates` tables quoted in
     * the same unit.
     */
    unit?: string;
    /** Optional line under the occupancy table, e.g. a separate festive tier. */
    note?: string;
  };

  batchMonths: string[];
  batches: TripBatch[];

  /**
   * Rate tables shown where the fixed-departure calendar would otherwise sit.
   *
   * Set on any trip whose price is not driven by occupancy: a private trip
   * quoted on group size and pickup city, or a self-drive expedition quoted on
   * how you join the convoy with vehicle hire billed separately. Such a trip
   * may still carry a departure in `batches` — the booking panel reads that —
   * in which case these tables simply replace a one-row calendar.
   */
  privateRates?: {
    /** One line describing what the rates are quoted on. */
    basis: string;
    tables: {
      /** Card title, e.g. a pickup city or "Expedition fee". */
      heading: string;
      /** Secondary line under it, e.g. the vehicle or what the rate covers. */
      caption: string;
      /** What one price buys, e.g. "per vehicle". Defaults to "per person". */
      unit?: string;
      rows: { label: string; price: number | null }[];
    }[];
    /**
     * What to do above the largest listed group size. Left out when group size
     * is not what the rate turns on.
     */
    larger?: string;
    notes?: string[];
  } | null;

  packing: { title: string; icon: IconName; items: string[] }[];
  responsible: { icon: IconName; text: string }[];
  /**
   * What is paid when. Follows the same rule as `cancellationPolicy`: every
   * figure stays a visible bracketed placeholder until the operator confirms
   * the terms, because an invented instalment on a booking page is worse than
   * an obvious gap.
   */
  paymentPolicy: {
    rows: { stage: string; amount: string; due: string }[];
    notes: string[];
  };
  cancellationPolicy: { rows: { period: string; refund: string }[]; link: string };
  faqs: { q: string; a: string }[];
  relatedTrips: PackageCardItem[];
  cta: { heading: string; text: string };
  enquiryConfig: { packageName: string; sourcePage: string };
};
