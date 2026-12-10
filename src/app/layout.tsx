import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { EMAIL, PHONE, businessHours, site, socialLinks } from "@/data/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Himalayan & Domestic Trips`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: `${site.name} — Himalayan & Domestic Trips`,
    description: site.description,
  },
};

/**
 * Organization data is limited to facts we actually have. Phone, email and
 * address are confirmed and published; registrations are not, so they stay out.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  description: site.description,
  areaServed: "IN",
  telephone: PHONE,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "SCO-103, Sector 119",
    addressLocality: "SAS Nagar, Mohali",
    addressRegion: "Punjab",
    postalCode: "160055",
    addressCountry: "IN",
  },
  /**
   * Office hours, in the one form a search engine reads: a single
   * specification covering Monday to Saturday, with 24-hour times. Derived
   * from the same `businessHours` the contact card and footer render, so the
   * published hours and the structured ones cannot drift apart.
   */
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: businessHours.schema.days,
    opens: businessHours.schema.opens,
    closes: businessHours.schema.closes,
  },
  /**
   * `sameAs` is what ties these profiles to this business for a search
   * engine, instead of four pages it has no reason to connect. Derived from
   * the same list the footer renders, so the two cannot drift apart.
   */
  sameAs: socialLinks.map((social) => social.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /*
      `data-scroll-behavior="smooth"` is not decoration: it is the flag the
      router looks for. `globals.css` sets `scroll-behavior: smooth` on <html>
      so the in-page section jumps glide, but the router resets scroll on a
      route change with `documentElement.scrollTop = 0` — which that same rule
      turns into an animation the navigation then cancels, so the reset never
      lands. Without this attribute the router cannot tell the rule is there
      and skips the override, and opening a trip from a scrolled Spiti grid
      drops you into the middle of the new page. See
      https://nextjs.org/docs/messages/missing-data-scroll-behavior
    */
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
