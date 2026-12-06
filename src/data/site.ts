import type { BrandName } from "@/components/ui/BrandIcon";
import {
  domesticDestinations,
  himachalDestinations,
  spitiPackages,
  weekendTrips2N3D,
  weekendTrips3N4D,
} from "./packages";

/**
 * Confirmed business contact details. These are the published defaults so the
 * site shows them everywhere without needing dashboard configuration; an env
 * var still wins where one is set, which is how a staging deploy can point
 * somewhere else.
 */
export const PHONE = process.env.NEXT_PUBLIC_PHONE || "+91 9988373814";
export const EMAIL = process.env.NEXT_PUBLIC_EMAIL || "indiaontripofficial@gmail.com";
export const ADDRESS = "SCO-103, Sector 119, SAS Nagar, Mohali, Punjab 160055, India";

export const PHONE_LABEL = PHONE;
export const EMAIL_LABEL = EMAIL;
export const ADDRESS_LABEL = ADDRESS;

export const site = {
  name: "IndiaOnTrip",
  tagline: "Your Journey, Our Passion.",
  url: "https://www.indiaontrip.com",
  description:
    "Explore India's most beautiful destinations with IndiaOnTrip — Spiti Valley, Himachal, weekend group trips and curated domestic journeys.",
  utilityMessage: "Explore India's Most Beautiful Destinations with IndiaOnTrip.",
  promoChip: "Winter Spiti season is open — ask for departures",
} as const;

/** One product under a primary nav item. `meta` is the small grey right-hand note. */
export type NavChild = { label: string; href: string; meta?: string };

export type NavLink = { label: string; href: string; children?: NavChild[] };

/**
 * Primary navigation. The active link gets a 3px yellow underline.
 *
 * Every section carries its own products as a submenu, built from the same
 * card data the pages render, so a new package appears in the menu as soon as
 * it is added to `data/packages.ts` — there is no second list to keep in sync.
 */
export const navLinks: NavLink[] = [
  {
    label: "Spiti Valley",
    href: "/spiti-valley",
    children: spitiPackages.map((item) => ({
      label: item.title,
      href: item.href,
      meta: item.badge,
    })),
  },
  {
    label: "Himachal",
    href: "/#himachal-packages",
    children: himachalDestinations.map((item) => ({
      label: item.title,
      href: item.href,
      meta: item.badge,
    })),
  },
  {
    label: "Domestic Trips",
    href: "/#domestic-trips",
    children: domesticDestinations.map((item) => ({
      label: item.title,
      href: item.href,
    })),
  },
  {
    label: "Weekend Group Trips",
    href: "/#weekend-trips",
    children: [...weekendTrips2N3D, ...weekendTrips3N4D].map((item) => ({
      label: item.title,
      href: item.href,
      meta: item.duration,
    })),
  },
];

export const utilityLinks: { label: string; href: string }[] = [
  { label: "About Us", href: "/contact" },
  { label: "Blogs", href: "/contact" },
  { label: "Careers", href: "/contact" },
  { label: "Payments", href: "/contact" },
  { label: "Contact Us", href: "/contact" },
];

/**
 * The confirmed public profiles, in the order the owner gave them. These open
 * in a new tab, so each one needs `rel="noopener noreferrer"` at the call site.
 */
export const socialLinks: { label: string; icon: BrandName; href: string }[] = [
  { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/indiaontrip/" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/indiaontrip" },
  { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@Indiaontrip" },
  { label: "Pinterest", icon: "pinterest", href: "https://www.pinterest.com/indiaontrip/" },
];

export const footerDestinations: { label: string; href: string }[] = [
  { label: "Spiti Valley Packages", href: "/spiti-valley" },
  { label: "Himachal Packages", href: "/#himachal-packages" },
  { label: "Ladakh Tours", href: "/#domestic-trips" },
  { label: "Kerala Tours", href: "/#domestic-trips" },
  { label: "Rajasthan Tours", href: "/#domestic-trips" },
  { label: "Kashmir Tours", href: "/#domestic-trips" },
];

export const quickLinks: { label: string; href: string }[] = [
  { label: "About Us", href: "/contact" },
  { label: "Blogs", href: "/contact" },
  { label: "Careers", href: "/contact" },
  { label: "Payments", href: "/contact" },
  { label: "FAQs", href: "/contact" },
  { label: "Terms & Conditions", href: "/contact" },
  { label: "Privacy Policy", href: "/contact" },
];

/**
 * Registrations and platform listings — never presented as awards.
 * Each tile keeps a dashed slot for the official logo artwork.
 */
export const recognitions: { title: string; kind: string }[] = [
  { title: "Government of India", kind: "Registration" },
  { title: "GST Registered Business", kind: "Registration" },
  { title: "Startup India", kind: "Recognition" },
  { title: "Goibibo", kind: "Platform listing" },
];

export const businessCredentials =
  "MSME | GST Registered | Startup India | [Other verified business credentials]";

export const copyright = `Copyright © 2026 ${site.name}. All rights reserved.`;
