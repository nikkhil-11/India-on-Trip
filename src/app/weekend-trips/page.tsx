import type { Metadata } from "next";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import PageBanner from "@/components/layout/PageBanner";
import BlogCard from "@/components/blog/BlogCard";
import EnquiryForm from "@/components/forms/EnquiryForm";
import GoogleReviews from "@/components/home/GoogleReviews";
import WhyTravel from "@/components/home/WhyTravel";
import WeekendTripFinder from "@/components/weekend/WeekendTripFinder";
import { departuresByPackage } from "@/data/departures";
import { PHONE, PHONE_LABEL, site } from "@/data/site";
import { weekendEnquiryPoints, weekendGuides, weekendPage, weekendTrips } from "@/data/weekend";
import { whatsappEnabled, whatsappHrefOrFallback } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Weekend Group Trips — 2N / 3D & 3N / 4D Himalayan Getaways",
  description:
    "Weekend group trips from IndiaOnTrip: Manali – Sissu – Kasol, McLeodganj – Triund, Jibhi – Tirthan, Kasol – Kheerganga, Chopta – Tungnath, Shimla – Kalpa – Chitkul and more, in 2N / 3D and 3N / 4D formats.",
  alternates: { canonical: "/weekend-trips" },
  openGraph: {
    url: "/weekend-trips",
    title: `Weekend Group Trips | ${site.name}`,
    description: "Short Himalayan getaways for friends, couples and solo travellers — two or three nights in the hills.",
  },
};

export default function WeekendTripsPage() {
  const waHref = whatsappHrefOrFallback({}, "#weekend-enquiry");
  const telHref = PHONE ? `tel:${PHONE.replace(/\s/g, "")}` : "/contact";

  return (
    <>
      {/* 1. Heading and introduction */}
      <PageBanner
        tone="photo"
        current="Weekend Group Trips"
        eyebrow="Weekend Getaways"
        title={weekendPage.title}
        lede={weekendPage.subtitle}
        image={weekendPage.banner}
        imageAlt={weekendPage.bannerAlt}
      >
        {/* One row at every width: the photo banner has a fixed 270px height
            on phones, so a wrapped second button would be clipped. The
            shorter phone labels are what make the pair fit. */}
        <div className="flex gap-3 max-b640:gap-2">
          <Button href="#weekend-listing" variant="primary" size="lg" iconRight="arrow" className="max-b640:px-4">
            Browse<span className="max-b640:hidden"> Weekend</span> Trips
          </Button>
          <Button href="#weekend-enquiry" variant="ghost" size="lg" className="max-b640:px-4">
            <span className="max-b640:hidden">Get a </span>Custom Quote
          </Button>
        </div>
      </PageBanner>

      {/* Quick-facts strip. Every figure is counted from the trip data. */}
      <section aria-label="Weekend trips at a glance" className="border-b border-line bg-light">
        <ul className="container-page grid grid-cols-4 divide-x divide-line max-b760:grid-cols-2 max-b760:divide-x-0 max-b760:gap-y-1">
          {[
            { icon: "route" as const, value: `${weekendTrips.length} routes`, label: "across the hills" },
            { icon: "clock" as const, value: "2N / 3D", label: "and 3N / 4D formats" },
            { icon: "users" as const, value: "Group trips", label: "for friends & solo travellers" },
            { icon: "chat" as const, value: "Talk to us", label: "on call or WhatsApp" },
          ].map((fact) => (
            <li key={fact.value} className="flex items-center gap-3 px-5 py-5 first:pl-0 max-b760:px-0 max-b760:py-3.5">
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-white text-primary shadow-card"
                aria-hidden="true"
              >
                <Icon name={fact.icon} size={20} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[16px] font-extrabold leading-tight text-deep max-b640:text-[14.5px]">
                  {fact.value}
                </span>
                <span className="block text-[13px] leading-snug text-muted max-b640:text-[12px]">{fact.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2–4. Popular destinations, trip cards and their enquiry links */}
      <WeekendTripFinder />

      {/* 5. Traveller experiences */}
      <GoogleReviews />

      {/* 6. Travel guides */}
      <section className="section-y" aria-labelledby="weekend-guides-heading">
        <div className="container-page">
          <SectionHeading
            id="weekend-guides-heading"
            eyebrow="Read Before You Go"
            title="Travel Guides & Inspiration"
            subtitle="Practical advice from our team on handling altitude, packing for the cold and paying for a trip safely."
            action={{ label: "View All Guides", href: "/blogs" }}
          />

          <div className="mt-10 grid grid-cols-3 gap-6 max-b1024:grid-cols-2 max-b640:mt-6 max-b640:grid-cols-1 max-b640:gap-4">
            {weekendGuides.map((post, index) => (
              <BlogCard
                key={post.slug}
                post={post}
                // Two columns on tablet: the third card would sit alone.
                className={index === 2 ? "max-b1024:hidden max-b640:block" : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why choose us */}
      <WhyTravel />

      {/* 8. Talk to a travel expert */}
      <section id="weekend-enquiry" className="section-y scroll-mt-28">
        <div className="container-page grid gap-10 max-b640:gap-5 b1100:grid-cols-[1fr_440px]">
          <div className="min-w-0">
            <p className="t-eyebrow">Talk To Our Team</p>
            <h2 className="t-h2 mt-2 max-b640:mt-1.5">Have Questions? Let&rsquo;s Plan Your Weekend.</h2>
            <p className="mt-4 max-w-[560px] text-[16px] leading-[1.7] text-muted max-b640:mt-3 max-b640:text-[14.5px]">
              Not sure which route suits your group, or want to travel on your own dates? Share your plans with our
              trip planners and we will help you choose the right getaway.
            </p>

            <ul className="mt-8 space-y-3.5 max-b640:mt-6 max-b640:space-y-3">
              {weekendEnquiryPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] leading-[1.65] text-body">
                  <Icon name="checkcircle" size={19} className="mt-0.5 shrink-0 text-success" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-panel bg-deep p-6 max-b640:mt-6 max-b640:p-5">
              <p className="font-display text-[19px] font-extrabold leading-[1.3] !text-white max-b640:text-[17px]">
                Prefer to talk it through?
              </p>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-white/75">
                Call or message us and a trip planner will help you pick your weekend.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 max-b640:mt-4 max-b640:flex-col">
                <Button href={telHref} variant="primary" iconLeft="phone">
                  Call {PHONE_LABEL}
                </Button>
                <Button href={waHref} variant="outlineLight" iconLeft="whatsapp">
                  WhatsApp Us
                  {whatsappEnabled ? null : <span className="sr-only"> — opens the enquiry form</span>}
                </Button>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <div className="b1100:sticky b1100:top-24">
              <EnquiryForm
                variant="sidebar"
                destination="Weekend Group Trips"
                heading="Plan Your Weekend Getaway"
                sourcePage="/weekend-trips"
                uid="weekend-sidebar"
                departures={departuresByPackage}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
