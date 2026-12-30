import { formatPrice } from "./format";
import { isoFromDayMonthYear } from "./date";
import type { OccupancyId, Trip, TripBatch } from "@/types/trip";

/**
 * A trip's URL, e.g. "/kerala/explore-kerala-with-houseboat".
 *
 * Built from the trip's own destination section rather than written out at
 * each call site, so the link, the canonical, the sitemap entry and the
 * JSON-LD `url` can never drift apart — and a second destination needs no new
 * copies of any of them.
 */
export function tripPath(trip: Trip): string {
  return `${trip.destinationHref}/${trip.slug}`;
}

/** Human label for a departure, e.g. "[DD] Nov 2026 → [DD] Nov 2026". */
export function batchLabel(batch: TripBatch): string {
  return `${batch.start} → ${batch.end}`;
}

/**
 * The same departure with the year said once, for a dropdown row too narrow
 * to hold it twice: "28 Nov → 06 Dec 2026". A departure that crosses into the
 * next year keeps both years, because dropping either would misread.
 *
 * Display only. What an enquiry carries to the team stays `batchLabel`, so a
 * date can never reach them half-written.
 */
export function compactBatchLabel(batch: TripBatch): string {
  const year = /\s\d{4}$/;
  const startYear = batch.start.match(year)?.[0];
  const endYear = batch.end.match(year)?.[0];

  if (startYear && startYear === endYear) {
    return `${batch.start.replace(year, "")} → ${batch.end}`;
  }

  return batchLabel(batch);
}

/** Departures a traveller can still enquire about. */
export function openBatches(trip: Trip): TripBatch[] {
  return trip.batches.filter((batch) => batch.status !== "Sold Out");
}

/**
 * One open departure, shaped for the enquiry form's Departure Batch field.
 *
 * `value` is what an enquiry carries and `label` what the field shows, which
 * are deliberately not the same string. `start` and `end` are null when the
 * date is still a `[DD] Nov 2026` placeholder — such a departure cannot be
 * put on a calendar, so the field falls back to a plain list.
 */
export type DepartureChoice = {
  value: string;
  label: string;
  /** The month heading it belongs under, for the list fallback. */
  month: string;
  start: string | null;
  end: string | null;
  hint?: string;
};

export function departureChoices(trip: Trip): DepartureChoice[] {
  return openBatches(trip).map((batch) => ({
    value: batchLabel(batch),
    label: compactBatchLabel(batch),
    month: batch.month,
    start: isoFromDayMonthYear(batch.start),
    end: isoFromDayMonthYear(batch.end),
    hint: batch.status === "Filling Fast" ? "Filling fast" : undefined,
  }));
}

export function findBatch(trip: Trip, batchId: string | null): TripBatch | undefined {
  if (!batchId) return undefined;
  return trip.batches.find((batch) => batch.id === batchId);
}

/**
 * Most specific price wins: the batch override, then the occupancy row, then
 * the trip's "from" price. Null all the way down means nothing is confirmed
 * yet and the UI shows the ₹[Price] placeholder.
 */
export function resolvePrice(trip: Trip, batchId: string | null, occupancy: OccupancyId): number | null {
  const batch = findBatch(trip, batchId);
  const batchPrice = batch?.prices?.[occupancy];
  if (typeof batchPrice === "number") return batchPrice;

  const row = trip.pricing.occupancy.find((item) => item.id === occupancy);
  if (typeof row?.price === "number") return row.price;

  return trip.pricing.fromPrice;
}

/** What one quoted price buys: "per person" unless the trip says otherwise. */
export function priceUnit(trip: Trip): string {
  return trip.pricing.unit ?? "per person";
}

export function priceLabel(trip: Trip, batchId: string | null, occupancy: OccupancyId): string {
  return formatPrice(resolvePrice(trip, batchId, occupancy));
}

/**
 * The occupancy a trip page opens on. Rows are ordered for reading — largest
 * party first — which is not the same as the one to pre-select, so this skips
 * any row carrying a `note` (an occupancy sold on some departures only) and
 * lands on the first unconditional one. Falls back to the first row for a
 * trip whose rates are all conditional.
 */
export function defaultOccupancy(trip: Trip): OccupancyId {
  const rows = trip.pricing.occupancy;
  return (rows.find((row) => !row.note) ?? rows[0])?.id ?? "triple";
}

export function occupancyLabel(trip: Trip, occupancy: OccupancyId): string {
  return trip.pricing.occupancy.find((item) => item.id === occupancy)?.label ?? "";
}

/** Groups batches by month for the month-filtered Batches section. */
export function batchesByMonth(trip: Trip): Record<string, TripBatch[]> {
  return trip.batches.reduce<Record<string, TripBatch[]>>((accumulator, batch) => {
    (accumulator[batch.month] ??= []).push(batch);
    return accumulator;
  }, {});
}
