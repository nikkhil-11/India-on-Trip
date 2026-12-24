import type { IconName } from "@/components/ui/Icon";

/**
 * Copy for the `/himachal` destination page.
 *
 * Drawn from the Shimla – Manali honeymoon itinerary, the only Himachal
 * package written up so far. Nothing here goes beyond what that itinerary
 * says, the same rule `data/kerala.ts` and `data/spiti.ts` follow.
 */
export const himachalPage = {
  title: "Himachal Packages",
  subtitle:
    "Shimla's ridge, Manali's deodar forests and the snow at Solang — Himachal trips that start and end at Delhi or Chandigarh.",
  /** The owner's own photograph; also the homepage's Himachal slide. */
  banner: "/images/hero/himachal-snow-village.webp",
  bannerAlt: "Snow-covered wooden houses and deodar forest in a Himachal valley",
} as const;

/** "About Himachal" explainer cards. */
export const aboutHimachal: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "temple",
    title: "Shimla",
    text: "The Ridge, Mall Road and colonial-era Christ Church in town, with Kufri, Green Valley, the Himalayan Nature Park and the hilltop Jakhoo Temple close by.",
  },
  {
    icon: "mountain",
    title: "Manali and Solang",
    text: "Hadimba Devi Temple in its deodar forest, the cafés of Old Manali, the hot springs at Vashisht, and Solang Valley's snow and adventure activities further up.",
  },
  {
    icon: "car",
    title: "Easy to reach",
    text: "Trips start and end at Delhi or Chandigarh, with a private vehicle from pickup to drop. The drive between the two towns runs through Mandi and along the Beas.",
  },
];
