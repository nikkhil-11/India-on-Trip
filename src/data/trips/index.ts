import type { Trip } from "@/types/trip";
import { AVAILABLE_TRIP_SLUGS, tripBasePath } from "../trip-slugs";
import { himachalPackages, keralaPackages, spitiPackages } from "../packages";
import { priceUnit } from "@/lib/trip";
import { exploreKeralaWithHouseboat } from "./explore-kerala-with-houseboat";
import { shimlaManaliHoneymoonPackage } from "./shimla-manali-honeymoon-package";
import { summerSpitiValleyGroupTrip } from "./summer-spiti-valley-group-trip";
import { winterSpitiValleyGroupTrip } from "./winter-spiti-valley-group-trip";
import { winterSpitiValleyPrivateTrip } from "./winter-spiti-valley-private-trip";
import { winterSpitiValleySelfDriveExpedition } from "./winter-spiti-valley-self-drive-expedition";

/**
 * Every published itinerary. Adding a trip is two lines: import the data file
 * and list it here, then add its slug and destination base path to
 * `AVAILABLE_TRIPS` so package cards start linking to it. Each destination
 * route's `generateStaticParams` picks it up automatically.
 */
export const trips: Trip[] = [
  winterSpitiValleyGroupTrip,
  winterSpitiValleySelfDriveExpedition,
  winterSpitiValleyPrivateTrip,
  summerSpitiValleyGroupTrip,
  exploreKeralaWithHouseboat,
  shimlaManaliHoneymoonPackage,
];

export const tripsBySlug: Record<string, Trip> = Object.fromEntries(
  trips.map((trip) => [trip.slug, trip]),
);

export function getTrip(slug: string): Trip | undefined {
  return tripsBySlug[slug];
}

export const tripSlugs = trips.map((trip) => trip.slug);

/** The slugs filed under one destination section, e.g. "/kerala". */
export function tripSlugsUnder(basePath: string): string[] {
  return trips.filter((trip) => trip.destinationHref === basePath).map((trip) => trip.slug);
}

// Fail the build loudly rather than shipping cards that link to a 404, or a
// published trip that no card points at.
const missingData = AVAILABLE_TRIP_SLUGS.filter((slug) => !tripsBySlug[slug]);
const missingListing = tripSlugs.filter((slug) => !tripBasePath(slug));

/*
  A trip whose own `destinationHref` disagrees with the base path it is listed
  under would render its breadcrumb and "View All Packages" link into one
  section while its URL, canonical and sitemap entry pointed at another. Same
  class of silent breakage as a missing slug, so it fails the build the same way.
*/
const misfiled = trips
  .filter((trip) => tripBasePath(trip.slug) && trip.destinationHref !== tripBasePath(trip.slug))
  .map((trip) => `${trip.slug} (data says ${trip.destinationHref}, listed under ${tripBasePath(trip.slug)})`);

/**
 * The lowest rate a trip actually publishes, in the trip's own price unit —
 * per person by default, per couple on the honeymoon package.
 *
 * Occupancy rates plus any `privateRates` table quoted in that same unit.
 * Tables in another unit — the self-drive hire cars, at "per vehicle" — are
 * skipped: those buy a vehicle, not a place on the trip, and the cheapest of
 * them is lower than the entry fee, so counting them would advertise a price
 * nobody can actually join for.
 */
export function tripFromPrice(trip: Trip): number | null {
  const unit = priceUnit(trip);
  const rates: number[] = [
    ...trip.pricing.occupancy.map((row) => row.price),
    ...(trip.privateRates?.tables ?? [])
      .filter((table) => (table.unit ?? "per person") === unit)
      .flatMap((table) => table.rows.map((row) => row.price)),
  ].filter((price): price is number => typeof price === "number");

  return rates.length > 0 ? Math.min(...rates) : null;
}

/*
  Card prices and route endpoints are written by hand in data/packages.ts,
  because this file's trips import back from there and the cycle would be
  real. So assert them here instead: a rate or a pickup city corrected in a
  trip file but not on its card is wrong information in front of a customer,
  which is the drift worth failing a build over.
*/
const cardDrift = [...spitiPackages, ...keralaPackages, ...himachalPackages]
  .flatMap((item) => {
    const trip = tripsBySlug[item.slug];
    if (!trip) return [];

    const price = tripFromPrice(trip);
    const start = trip.route[0] ?? null;
    const end = trip.route[trip.route.length - 1] ?? null;
    // A per-couple trip on a card still reading "per person" would quote half the real figure per head.
    const unit = priceUnit(trip);
    const cardUnit = item.priceSuffix ?? "per person";

    return [
      price !== (item.priceFrom ?? null) &&
        `${item.slug} priceFrom (card ${item.priceFrom ?? "null"}, trip data ${price ?? "null"})`,
      !cardUnit.startsWith(unit) && `${item.slug} price unit (card "${cardUnit}", trip data "${unit}")`,
      start !== (item.startPoint ?? null) &&
        `${item.slug} startPoint (card ${item.startPoint ?? "null"}, route starts ${start ?? "null"})`,
      end !== (item.endPoint ?? null) &&
        `${item.slug} endPoint (card ${item.endPoint ?? "null"}, route ends ${end ?? "null"})`,
    ].filter((entry): entry is string => typeof entry === "string");
  });

if (missingData.length > 0 || missingListing.length > 0 || misfiled.length > 0 || cardDrift.length > 0) {
  throw new Error(
    [
      "data/trips/index.ts is out of sync with data/trip-slugs.ts.",
      missingData.length > 0 && `Listed in AVAILABLE_TRIPS but no data file: ${missingData.join(", ")}.`,
      missingListing.length > 0 && `Has a data file but missing from AVAILABLE_TRIPS: ${missingListing.join(", ")}.`,
      misfiled.length > 0 && `destinationHref does not match the listed base path: ${misfiled.join("; ")}.`,
      cardDrift.length > 0 && `Card data disagrees with the trip's own data file: ${cardDrift.join("; ")}.`,
    ]
      .filter(Boolean)
      .join(" "),
  );
}
