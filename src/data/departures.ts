import { trips } from "./trips";
import { allPackageOptions } from "@/components/forms/enquirySchema";
import { departureChoices, type DepartureChoice } from "@/lib/trip";

/**
 * The departures each package can still be enquired about, keyed by the exact
 * string the enquiry form's "Interested Trip / Package" select holds.
 *
 * The enquiry forms that stand on their own — the contact page, the home and
 * Spiti sidebars — have no trip to read, so their Departure Batch field was a
 * free-text box and a traveller could ask for a date no group leaves on. This
 * map lets them put the same real departures on a calendar that a trip page
 * shows, and it is derived rather than written out so a batch that sells out
 * or a date that moves never has to be corrected in two places.
 *
 * It is built on the server and handed down as a prop. Importing the trip
 * data into a client component would pull every itinerary, FAQ and photo
 * caption into the browser bundle to show a few dates; this way only the
 * dates travel.
 *
 * Sold-out departures are dropped, exactly as `openBatches` drops them for
 * the trip pages. A trip with no fixed departures at all — a private trip
 * runs on the traveller's own dates — is absent from the map, which leaves
 * its field on the open calendar rather than a fixed list.
 */

export type { DepartureChoice };

export type DeparturesByPackage = Record<string, DepartureChoice[]>;

export const departuresByPackage: DeparturesByPackage = Object.fromEntries(
  trips
    .map((trip) => [trip.enquiryConfig.packageName, departureChoices(trip)] as const)
    .filter(([, choices]) => choices.length > 0),
);

/*
  A trip whose `enquiryConfig.packageName` is not one of the select's options
  would submit a package the form cannot show and would never match this map.
  Same class of bug as the slug checks in `data/trips/index.ts`, so it fails
  the build the same way rather than going out silently.
*/
const unlisted = trips
  .map((trip) => trip.enquiryConfig.packageName)
  .filter((name) => !allPackageOptions.includes(name));

if (unlisted.length > 0) {
  throw new Error(
    `data/trips: enquiryConfig.packageName is not listed in packageOptionGroups: ${unlisted.join(", ")}.`,
  );
}
