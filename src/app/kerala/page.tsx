import type { Metadata } from "next";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import PageBanner from "@/components/layout/PageBanner";
import PackageCard from "@/components/cards/PackageCard";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { departuresByPackage } from "@/data/departures";
import { aboutKerala, keralaPage } from "@/data/kerala";
import { keralaPackages } from "@/data/packages";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Kerala Packages — Munnar, Thekkady & Alleppey Houseboat Tours",
  description:
    "Kerala tour packages from IndiaOnTrip: a 4N / 5D Cochin–Munnar–Thekkady–Alleppey itinerary with an overnight houseboat cruise, plus private trips built around your own dates.",
  alternates: { canonical: "/kerala" },
  openGraph: {
    url: "/kerala",
    title: `Kerala Packages | ${site.name}`,
    description:
      "Tea hills, spice plantations and an overnight Kerala houseboat — itineraries that start and end at Cochin.",
  },
};

export default function KeralaPage() {
  return (
    <>
      <PageBanner
        tone="photo"
        current="Kerala"
        title={keralaPage.title}
        lede={keralaPage.subtitle}
        image={keralaPage.banner}
        imageAlt={keralaPage.bannerAlt}
      >
        <Button href="#kerala-enquiry" variant="primary" size="lg" iconRight="arrow">
          Plan Your Kerala Trip
        </Button>
      </PageBanner>

      <section className="section-y" aria-labelledby="kerala-packages-heading">
        <div className="container-page">
          {/* Keeps the heading order h1 -> h2 -> card h3 intact. */}
          <h2 id="kerala-packages-heading" className="sr-only">
            Kerala packages
          </h2>

          <div className="grid grid-cols-3 gap-6 max-b1024:grid-cols-2 max-b640:grid-cols-1 max-b640:gap-3">
            {keralaPackages.map((item) => (
              <PackageCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-light">
        <div className="container-page">
          <SectionHeading
            eyebrow="Know Before You Go"
            title="About Kerala"
            subtitle="The basics, with anything the itinerary does not confirm left clearly marked."
          />

          <ul className="mt-10 grid grid-cols-3 gap-6 max-b900:grid-cols-1 max-b640:mt-7 max-b640:gap-3">
            {aboutKerala.map((item) => (
              <li key={item.title} className="rounded-panel border border-line bg-white p-6 shadow-card max-b640:p-4">
                <span
                  className="grid h-11 w-11 place-items-center rounded-btn bg-tint text-primary"
                  aria-hidden="true"
                >
                  <Icon name={item.icon} size={21} />
                </span>
                <h3 className="mt-4 font-display text-[18px] font-extrabold leading-[1.3] text-deep">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="kerala-enquiry" className="section-y">
        <div className="container-page grid gap-10 max-b640:gap-7 b1100:grid-cols-[1fr_440px]">
          <div className="min-w-0">
            <h2 className="t-h2">Planning a Kerala trip?</h2>
            <p className="mt-4 max-w-[560px] text-[16px] leading-[1.7] text-muted max-b640:mt-3 max-b640:text-[14.5px]">
              Tell us your dates and who is coming along. We will quote the package for your group size and hotel
              category, and confirm what each night includes before anything is booked.
            </p>

            <ul className="mt-8 space-y-3.5 max-b640:mt-6 max-b640:space-y-3">
              {[
                "The 4N / 5D itinerary runs Cochin → Munnar → Thekkady → Alleppey → Cochin.",
                "Two nights in the Munnar tea hills, one at Thekkady and one aboard a houseboat.",
                "Transport is an AC vehicle sized to your group, quoted against a 550 km block.",
                "Enquiry only — no payment is taken anywhere on this site.",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] leading-[1.65] text-body">
                  <Icon name="checkcircle" size={19} className="mt-0.5 shrink-0 text-success" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <div className="b1100:sticky b1100:top-24">
              <EnquiryForm
                variant="sidebar"
                destination="Kerala"
                sourcePage="/kerala"
                uid="kerala-sidebar"
                departures={departuresByPackage}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
