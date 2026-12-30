import type { BlogPost } from "@/types/blog";
import { blogPostsBySlug } from "./blog";
import { weekendTrips2N3D, weekendTrips3N4D } from "./packages";

/**
 * Copy for the `/weekend-trips` page.
 *
 * The trips themselves are not redefined here: the page renders
 * `weekendTrips2N3D` and `weekendTrips3N4D` from `data/packages.ts`, the same
 * arrays the homepage rows and the nav submenu use, so a route added there
 * appears on this page too. The weekend trips carry no rate card or departure
 * dates yet, so nothing on this page states a price or a date.
 */

export const weekendTrips = [...weekendTrips2N3D, ...weekendTrips3N4D];

export const weekendPage = {
  title: "Weekend Group Trips",
  subtitle:
    "Short mountain getaways of two or three nights, planned end to end. Pick a route, bring your friends or come solo, and leave the planning to us.",
  /** Sissu Lake in Lahaul — the Manali – Sissu – Kasol card's own photograph. */
  banner: "/images/packages/weekend-manali-sissu-kasol.webp",
  bannerAlt: "Snow-covered peaks above Sissu in Lahaul, Himachal Pradesh, under a clear blue sky",
} as const;

/** Duration filter for the listing. Values match each item's `duration`. */
export const weekendDurationFilters = [
  { value: "All", label: "All trips" },
  { value: "2N / 3D", label: "2N / 3D" },
  { value: "3N / 4D", label: "3N / 4D" },
] as const;

export type WeekendDurationFilter = (typeof weekendDurationFilters)[number]["value"];

/** Short subtitles shown under each duration group when that filter is on. */
export const weekendDurationNotes: Record<WeekendDurationFilter, string> = {
  All: "Every weekend route we run, from quick two-night breaks to longer long-weekend escapes.",
  "2N / 3D": "Two nights, three days — the quickest way from the city into the hills.",
  "3N / 4D": "Three nights, four days — one more night for a long weekend and a little more ground covered.",
};

/** Points beside the enquiry form. Nothing here goes beyond the trip data. */
export const weekendEnquiryPoints = [
  `${weekendTrips.length} group routes across the hills, in 2N / 3D and 3N / 4D formats.`,
  "Tell us your dates and how many are coming — we share the plan, cost and next departure in writing.",
  "Every trip card opens an enquiry with that route already filled in.",
  "Enquiry only — no payment is taken anywhere on this site.",
];

/**
 * Guides shown in the "Read before you go" row. Chosen for what a first-time
 * mountain traveller asks before any hill trip: altitude, packing and paying
 * safely.
 */
const weekendGuideSlugs = [
  "altitude-on-the-spiti-road",
  "what-to-pack-for-winter-spiti",
  "how-to-pay-and-spot-a-fake-request",
];

export const weekendGuides: BlogPost[] = weekendGuideSlugs.map((slug) => {
  const post = blogPostsBySlug[slug];
  // Fail the build rather than render a gap if a post is renamed or removed.
  if (!post) throw new Error(`data/weekend.ts: no blog post with slug "${slug}"`);
  return post;
});
