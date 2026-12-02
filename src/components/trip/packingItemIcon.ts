import type { IconName } from "@/components/ui/Icon";

/**
 * Keyword rules that give each packing line its own icon. First match wins, so
 * the order is deliberate: "Spare pair of warm socks" must read as socks before
 * "spare" reaches the tools rule, and "Passport-size photographs" as a photo
 * before "passport" reaches the ID rule.
 */
const RULES: [RegExp, IconName][] = [
  [/thermal/i, "thermo"],
  [/t-shirt|layer/i, "shirt"],
  [/jacket/i, "jacket"],
  [/sock/i, "socks"],
  [/glove/i, "gloves"],
  [/\bcaps?\b|beanie/i, "cap"],
  [/shoe|boot|footwear/i, "boot"],
  [/backpack|rucksack|duffel|\bbags?\b/i, "bag"],
  [/towel/i, "towel"],
  [/chain/i, "chain"],
  [/phone/i, "phone"],
  [/power bank|charger|battery/i, "battery"],
  [/sunglass/i, "sunglasses"],
  [/bottle/i, "bottle"],
  [/camera/i, "camera"],
  [/photograph|\bphotos?\b/i, "image"],
  [/eatable|snack|\brations?\b|\bfood\b/i, "utensils"],
  [/first[- ]aid/i, "firstaid"],
  [/medicine|medication|prescription|tablet/i, "pill"],
  [/sunscreen|\bspf\b/i, "sun"],
  [/wipe|toilet paper|tissue/i, "tissue"],
  [/sanitiser|sanitizer/i, "droplet"],
  [/moisturiser|moisturizer|cream|balm|lotion/i, "tube"],
  [/cash|\batms?\b|money/i, "cash"],
  [/id card|aadhaar|identity|passport/i, "idcard"],
  [/licence|license|registration|insurance|\bpuc\b|papers|document/i, "document"],
  [/spare|tool|\bjack\b/i, "wrench"],
  [/vehicle|\bcar\b/i, "car"],
];

/**
 * Picks the icon for one packing line, falling back to the group's own icon
 * when nothing in the text is recognisable.
 */
export default function packingItemIcon(item: string, fallback: IconName): IconName {
  for (const [pattern, icon] of RULES) {
    if (pattern.test(item)) return icon;
  }
  return fallback;
}
