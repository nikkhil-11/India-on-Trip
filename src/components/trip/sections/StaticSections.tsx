import Link from "next/link";
import Icon from "@/components/ui/Icon";
import PackageCard from "@/components/cards/PackageCard";
import ReviewRail from "@/components/reviews/ReviewRail";
import InclusionsTabs from "../InclusionsTabs";
import PackingGroup from "../PackingGroup";
import PackingMobile from "../PackingMobile";
import FaqItem from "../FaqItem";
import DownloadPackingList from "./DownloadPackingList";
import StarRating from "@/components/ui/StarRating";
import GoogleMark from "@/components/ui/GoogleMark";
import { rowStyles } from "@/components/ui/rows";
import { googleReviewsMeta, reviewsForTrip } from "@/data/reviews";
import type { Trip } from "@/types/trip";

export function InclusionsSection({ trip }: { trip: Trip }) {
  return (
    <section id="inclusions" className="spy-section mt-14 max-b640:mt-10">
      <h2 className="t-h2">Inclusions &amp; Exclusions</h2>

      <InclusionsTabs inclusions={trip.inclusions} exclusions={trip.exclusions} />
    </section>
  );
}

export function PackingSection({ trip }: { trip: Trip }) {
  return (
    <section id="packing" className="spy-section mt-14 max-b640:mt-10">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 max-b640:gap-x-4 max-b640:gap-y-3">
        <div>
          <h2 className="t-h2">Things to Pack</h2>
          <p className="mt-2 text-[15px] text-muted">Everything we recommend carrying — download the list to tick off as you pack.</p>
        </div>
        <DownloadPackingList trip={trip} />
      </div>

      <PackingMobile packing={trip.packing} />

      {/* One card per category — replaced by the compact panel above below 640px. */}
      <div className="mt-8 grid grid-cols-2 gap-6 max-b760:grid-cols-1 max-b640:hidden">
        {trip.packing.map((group) => (
          <PackingGroup key={group.title} title={group.title} icon={group.icon} items={group.items} />
        ))}
      </div>
    </section>
  );
}

export function FaqSection({ trip }: { trip: Trip }) {
  return (
    <section id="faqs" className="spy-section mt-14 max-b640:mt-10">
      <h2 className="t-h2">Frequently Asked Questions</h2>

      <ul className="mt-6 space-y-3">
        {trip.faqs.map((faq, index) => (
          <FaqItem key={faq.q} question={faq.q} answer={faq.a} uid={`${trip.slug}-faq-${index}`} />
        ))}
      </ul>
    </section>
  );
}

/**
 * Google reviews from travellers who named this package in their own review.
 *
 * The selection rule lives with the data in `data/reviews.ts`; the short
 * version is that a review only reaches this page if the reviewer said which
 * format they booked. That is why a page can legitimately show two reviews
 * while the homepage shows 32 — and why a page with none renders nothing at
 * all rather than a heading over an empty row.
 *
 * It uses the same slider as the homepage. A grid put four tall cards on two
 * rows and cost most of a screen on a page whose main job is the booking
 * panel; the rail keeps the whole section one card tall. Two-up rather than
 * the homepage's three, because this column is sharing its width with that
 * panel.
 */
export function ReviewsSection({ trip }: { trip: Trip }) {
  const reviews = reviewsForTrip(trip.slug);
  if (reviews.length === 0) return null;

  return (
    <section className="mt-14 max-b640:mt-10">
      <ReviewRail
        reviews={reviews}
        label={`${reviews.length} Google reviews from travellers on this trip, scroll horizontally to browse`}
        itemClassName="w-[86%] shrink-0 snap-start b900:w-[calc((100%-24px)/2)]"
        header={
          <div className="min-w-0">
            <h2 className="t-h2">Traveller Reviews</h2>
            <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] text-muted">
              <GoogleMark size={16} />
              <span>
                {reviews.length === 1
                  ? "A review from a traveller who booked this trip"
                  : `${reviews.length} reviews from travellers who booked this trip`}
              </span>
              <StarRating value={googleReviewsMeta.averageRating} size={15} label={null} />
              <span>
                {googleReviewsMeta.averageRating} on Google ({googleReviewsMeta.totalReviewCount}{" "}
                reviews)
              </span>
            </p>

            <a
              href={googleReviewsMeta.listingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-primary transition-colors hover:text-deep"
            >
              Read All Reviews on Google
              <Icon name="arrow" size={17} strokeWidth={2.2} />
            </a>
          </div>
        }
      />
    </section>
  );
}

export function RelatedTrips({ trip }: { trip: Trip }) {
  return (
    <section className="mt-14 max-b640:mt-10">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 max-b640:gap-x-4 max-b640:gap-y-3">
        <h2 className="t-h2">More Ways to Explore {trip.destination.replace(/\s*Valley\s*/i, "")}</h2>
        <Link
          href={trip.destinationHref}
          className="inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-primary transition-colors hover:text-deep"
        >
          View All Packages
          <Icon name="arrow" size={18} strokeWidth={2} />
        </Link>
      </div>

      <div className={`mt-6 ${rowStyles.related.container}`}>
        {trip.relatedTrips.map((item) => (
          <PackageCard
            key={item.title}
            item={item}
            className={rowStyles.related.item}
            sizes="(max-width: 640px) 80vw, (max-width: 1100px) 45vw, 22vw"
          />
        ))}
      </div>
    </section>
  );
}
