import type { Metadata } from "next";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import PageBanner from "@/components/layout/PageBanner";
import PackageCard from "@/components/cards/PackageCard";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { departuresByPackage } from "@/data/departures";
import { aboutHimachal, himachalPage } from "@/data/himachal";
import { himachalPackages } from "@/data/packages";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Himachal Packages — Shimla, Manali & Honeymoon Tours",
  description:
    "Himachal tour packages from IndiaOnTrip: a 5N / 6D Shimla–Manali honeymoon package from Delhi or Chandigarh with a private vehicle, plus private trips built around your own dates.",
  alternates: { canonical: "/himachal" },
  openGraph: {
    url: "/himachal",
    title: `Himachal Packages | ${site.name}`,
    description:
      "Shimla, Manali and Solang Valley — Himachal itineraries that start and end at Delhi or Chandigarh.",
  },
};

export default function HimachalPage() {
  return (
    <>
      <PageBanner
        tone="photo"
        current="Himachal"
        title={himachalPage.title}
        lede={himachalPage.subtitle}
        image={himachalPage.banner}
        imageAlt={himachalPage.bannerAlt}
      >
        <Button href="#himachal-enquiry" variant="primary" size="lg" iconRight="arrow">
          Plan Your Himachal Trip
        </Button>
      </PageBanner>

      <section className="section-y" aria-labelledby="himachal-packages-heading">
        <div className="container-page">
          {/* Keeps the heading order h1 -> h2 -> card h3 intact. */}
          <h2 id="himachal-packages-heading" className="sr-only">
            Himachal packages
          </h2>

          <div className="grid grid-cols-3 gap-6 max-b1024:grid-cols-2 max-b640:grid-cols-1 max-b640:gap-3">
            {himachalPackages.map((item) => (
              <PackageCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-light">
        <div className="container-page">
          <SectionHeading
            eyebrow="Know Before You Go"
            title="About Himachal"
            subtitle="The two hill towns at the heart of our Himachal trips, and how you get there."
          />

          <ul className="mt-10 grid grid-cols-3 gap-6 max-b900:grid-cols-1 max-b640:mt-7 max-b640:gap-3">
            {aboutHimachal.map((item) => (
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

      <section id="himachal-enquiry" className="section-y">
        <div className="container-page grid gap-10 max-b640:gap-5 b1100:grid-cols-[1fr_440px]">
          <div className="min-w-0">
            <h2 className="t-h2">Planning a Himachal trip?</h2>
            <p className="mt-4 max-w-[560px] text-[16px] leading-[1.7] text-muted max-b640:mt-3 max-b640:text-[14.5px]">
              Tell us your dates, your pickup city and the hotel category you would like. We will confirm the
              package and what each night includes before anything is booked.
            </p>

            <ul className="mt-8 space-y-3.5 max-b640:mt-6 max-b640:space-y-3">
              {[
                "The 5N / 6D honeymoon package runs Delhi / Chandigarh → Shimla → Manali → Delhi / Chandigarh.",
                "Two nights in Shimla and three in Manali, with breakfast and dinner every day.",
                "Four hotel categories, Deluxe to Luxury, priced per couple.",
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
                destination="Himachal"
                sourcePage="/himachal"
                uid="himachal-sidebar"
                departures={departuresByPackage}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
