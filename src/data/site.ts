import type { BrandName } from "@/components/ui/BrandIcon";
import type { IconName } from "@/components/ui/Icon";
import {
  domesticDestinations,
  himachalDestinations,
  keralaPackages,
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
    label: "Kerala",
    href: "/kerala",
    children: keralaPackages.map((item) => ({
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
  { label: "About Us", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "Careers", href: "/contact" },
  { label: "Payments", href: "/payments" },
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
  { label: "Himachal Packages", href: "/#himachal-packages" },
  { label: "Ladakh Tours", href: "/#domestic-trips" },
  { label: "Kerala Packages", href: "/kerala" },
  { label: "Rajasthan Tours", href: "/#domestic-trips" },
  { label: "Kashmir Tours", href: "/#domestic-trips" },
];

export const quickLinks: { label: string; href: string }[] = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Our Blogs", href: "/blogs" },
  { label: "Careers", href: "/contact" },
  { label: "Payments", href: "/payments" },
  { label: "FAQs", href: "/contact#faqs" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
  { label: "Photo Credits", href: "/photo-credits" },
];

/**
 * The three policy pages, in the order a traveller meets them: what we do with
 * their details, what they agree to when they book, and what happens if the
 * plan changes. Rendered as the cross-links at the foot of each policy page, so
 * every one of them points at the other two without a hand-maintained list per
 * page.
 */
export const legalLinks: { label: string; href: string; summary: string; icon: IconName }[] = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
    summary: "What we collect from an enquiry, who processes it and how long we keep it.",
    icon: "lock",
  },
  {
    label: "Terms & Conditions",
    href: "/terms-conditions",
    summary: "The terms a booking is made under — fitness, documents, pricing and liability.",
    icon: "document",
  },
  {
    label: "Cancellation & Refund Policy",
    href: "/cancellation-policy",
    summary: "How to cancel, what is refundable, and what happens if we have to call a trip off.",
    icon: "calendar",
  },
];

/**
 * Office hours, confirmed by the owner: Monday to Saturday, 10am to 7pm.
 *
 * One definition serves three shapes, so a change here moves every surface at
 * once: `value` for the contact card, `short` for a line inside running copy
 * (the footer and the legal contact blocks), and `schema` for the
 * `openingHoursSpecification` in the Organization JSON-LD, where the times
 * must be 24-hour and the days must be schema.org day names.
 */
export const businessHours = {
  value: "Monday to Saturday, 10:00 am – 7:00 pm",
  note: "The enquiry form and WhatsApp stay open around the clock — we reply within these hours.",
  short: "Mon–Sat, 10 am – 7 pm",
  schema: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "10:00",
    closes: "19:00",
  },
} as const;

/**
 * Registrations — never presented as awards. Each tile carries the official
 * logo artwork of the issuing authority.
 */
export const recognitions: {
  title: string;
  kind: string;
  logo: string;
  logoAlt: string;
  /** Per-logo sizing — a tall symbol and a wide lockup need different caps. */
  logoClass: string;
}[] = [
  {
    title: "GST Registered Business",
    kind: "Registration",
    logo: "/images/recognitions/gst.svg",
    logoAlt: "Goods and Services Tax, Government of India",
    logoClass: "h-[60px] w-auto max-b640:h-[52px]",
  },
  {
    title: "MSME Registered",
    kind: "Registration",
    logo: "/images/recognitions/msme.png",
    logoAlt: "Ministry of Micro, Small & Medium Enterprises, Government of India",
    logoClass: "h-auto w-full max-w-[215px] max-b640:max-w-[160px]",
  },
];

export const businessCredentials = "MSME | GST Registered";

export const copyright = `Copyright © 2026 ${site.name}. All rights reserved.`;
