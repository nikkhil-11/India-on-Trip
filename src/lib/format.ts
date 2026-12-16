/** Shown wherever a real price has not been confirmed yet. */
export const PRICE_PLACEHOLDER = "₹[Price]";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/**
 * Formats a price as `₹1,23,456`.
 * Returns the visible `₹[Price]` placeholder while the value is unconfirmed,
 * so the site never implies a price we have not been given.
 */
export function formatPrice(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return PRICE_PLACEHOLDER;
  return inr.format(value).replace(/\s/g, "");
}

/** Shown wherever a trip's start and end points are not known yet. */
export const ROUTE_PLACEHOLDER = "[Route]";

/**
 * The start and end of a trip, as one short line.
 *
 * Every trip on the site today returns to where it began, and "Delhi → Delhi"
 * reads like a mistake rather than a round trip — so a circular route is named
 * as one. A point-to-point trip gets the arrow it deserves.
 */
export function routeEndpoints(
  start: string | null | undefined,
  end: string | null | undefined,
): string {
  if (!start || !end) return ROUTE_PLACEHOLDER;
  return start === end ? `Round trip from ${start}` : `${start} → ${end}`;
}

/** Joins non-empty parts with a middot, e.g. "Group Trip · 7N / 8D". */
export function joinMeta(parts: (string | null | undefined | false)[]): string {
  return parts.filter(Boolean).join(" · ");
}

/** "Winter Spiti Valley Group Trip" -> initials for avatar chips. */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Drops the word "Valley" so headings read "Let's Plan Your Spiti Adventure!". */
export function shortDestination(destination: string): string {
  return destination.replace(/\s*valley\s*/i, " ").trim();
}
