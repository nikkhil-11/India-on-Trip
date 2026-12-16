import type { IconName } from "@/components/ui/Icon";

/**
 * Copy for the `/kerala` destination page.
 *
 * Everything here is drawn from the operator's own "Explore Kerala with
 * Houseboat" itinerary. Where the itinerary says nothing — hotel categories,
 * the best months to travel — the card says so in brackets rather than
 * filling the gap, the same rule `data/spiti.ts` follows.
 */
export const keralaPage = {
  title: "Kerala Packages",
  subtitle:
    "Tea hills, spice country and a night afloat on the Alleppey backwaters — Kerala itineraries that start and end at Cochin.",
  banner: "/images/hero/kerala-backwaters-houseboat.webp",
  bannerAlt: "A traditional Kerala houseboat moored among palms on the backwaters",
} as const;

/** "About Kerala" explainer cards. */
export const aboutKerala: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "droplet",
    title: "The backwaters",
    text: "A network of canals, lakes and paddy country behind the coast. Alleppey is where the houseboats run from, and a night on one is part of the 4N / 5D package.",
  },
  {
    icon: "leaf",
    title: "Hills and spice country",
    text: "Munnar's tea estates sit high in the Western Ghats; Thekkady, a few hours south, grows cardamom, pepper, cinnamon and cloves and backs onto the Periyar reserve.",
  },
  {
    icon: "pin",
    title: "Easy to reach",
    text: "Trips begin and end at Cochin, so you can fly into Cochin International Airport or arrive at Ernakulam Railway Station and be picked up at either.",
  },
];
