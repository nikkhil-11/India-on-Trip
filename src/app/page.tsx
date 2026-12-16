import type { Metadata } from "next";
import HeroSlider from "@/components/home/HeroSlider";
import SpitiPackages from "@/components/home/SpitiPackages";
import HimachalPackages from "@/components/home/HimachalPackages";
import WeekendRow from "@/components/home/WeekendRow";
import DomesticTrips from "@/components/home/DomesticTrips";
import WhyTravel from "@/components/home/WhyTravel";
import Recognitions from "@/components/home/Recognitions";
import GoogleReviews from "@/components/home/GoogleReviews";
import BookingSteps from "@/components/home/BookingSteps";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { departuresByPackage } from "@/data/departures";
import { weekendTrips2N3D, weekendTrips3N4D } from "@/data/packages";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Spiti Valley, Himachal & Weekend Group Trips",
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: `${site.name} — Spiti Valley, Himachal & Weekend Group Trips`,
    description: site.description,
  },
};

export default function Home() {
  return (
    <>
      <HeroSlider />
      <SpitiPackages />
      <HimachalPackages />

      <WeekendRow
        id="weekend-trips"
        title="Weekend Group Trips"
        subtitle="Short Getaways, Big Experiences – Perfect for Friends, Couples & Solo Travellers."
        pill="2N / 3D Weekend Trips"
        items={weekendTrips2N3D}
        columns={3}
      />

      <WeekendRow
        id="longer-weekend-escapes"
        title="Longer Weekend Escapes"
        subtitle="A little more time in the mountains – ideal for a long weekend."
        pill="3N / 4D Weekend Trips"
        items={weekendTrips3N4D}
        columns={2}
        tinted
      />

      <DomesticTrips />
      <WhyTravel />
      <Recognitions />
      <GoogleReviews />

      {/* The reviews section above also sits on `bg-light`, so this one needs a
          rule to keep the seam between the two legible. */}
      <section id="enquiry" className="section-y border-t border-line bg-light">
        <div className="container-page grid gap-10 max-b640:gap-5 b1100:grid-cols-[1fr_440px]">
          <div className="min-w-0">
            <BookingSteps />
          </div>

          <div className="min-w-0">
            <div className="b1100:sticky b1100:top-24">
              <EnquiryForm
                variant="sidebar"
                sourcePage="/"
                uid="home-sidebar"
                departures={departuresByPackage}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
