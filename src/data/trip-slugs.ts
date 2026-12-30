/**
 * Every slug that has a data file under `data/trips/`, mapped to the
 * destination section it is filed under.
 *
 * The base path is what turns a slug into a URL — `/spiti-valley/<slug>`,
 * `/kerala/<slug>` — so a trip's link, its canonical, its sitemap entry and
 * its JSON-LD all come from this one place. Package cards point at a trip page
 * only when the slug is listed here; everything else routes to the enquiry
 * page so no card is a dead link.
 *
 * Add the slug here in the same commit as the new data file —
 * `data/trips/index.ts` fails the build if the two ever disagree, and again if
 * a trip's own `destinationHref` does not match the base path listed here.
 */
export const AVAILABLE_TRIPS = {
  "winter-spiti-valley-group-trip": "/spiti-valley",
  "winter-spiti-valley-self-drive-expedition": "/spiti-valley",
  "winter-spiti-valley-private-trip": "/spiti-valley",
  "summer-spiti-valley-group-trip": "/spiti-valley",
  "explore-kerala-with-houseboat": "/kerala",
  "shimla-manali-honeymoon-package": "/himachal",
} as const;

export type AvailableTripSlug = keyof typeof AVAILABLE_TRIPS;

export const AVAILABLE_TRIP_SLUGS = Object.keys(AVAILABLE_TRIPS) as AvailableTripSlug[];

/** Slugs planned but not yet written up; kept so the card copy stays stable. */
export const PLANNED_TRIP_SLUGS = [
  "summer-spiti-valley-self-drive-expedition",
  "summer-spiti-valley-private-trip",
] as const;

export function isTripAvailable(slug: string): boolean {
  return slug in AVAILABLE_TRIPS;
}

/** The destination section a published trip is filed under, e.g. "/kerala". */
export function tripBasePath(slug: string): string | undefined {
  return (AVAILABLE_TRIPS as Record<string, string>)[slug];
}

/**
 * Trip-page link when the itinerary exists, otherwise the enquiry page with
 * the package name carried across so the form arrives prefilled.
 */
export function tripHref(slug: string, title: string): string {
  const base = tripBasePath(slug);
  return base ? `${base}/${slug}` : `/contact?package=${encodeURIComponent(title)}`;
}
