import Link from "next/link";
import Icon from "@/components/ui/Icon";
import PackageCard from "@/components/cards/PackageCard";
import ReviewCard from "@/components/cards/ReviewCard";
import InclusionsTabs from "../InclusionsTabs";
import PackingGroup from "../PackingGroup";
import PackingMobile from "../PackingMobile";
import FaqItem from "../FaqItem";
import DownloadPackingList from "./DownloadPackingList";
import { rowStyles } from "@/components/ui/rows";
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

export function ReviewsSection({ trip }: { trip: Trip }) {
  return (
    <section className="mt-14 max-b640:mt-10">
      <h2 className="t-h2">Traveller Reviews</h2>
      <p className="mt-2 text-[15px] text-muted">
        Placeholders only — no ratings are shown until real reviews are collected.
      </p>

      <div className={`mt-6 ${rowStyles.reviews.container}`}>
        {trip.reviews.map((review, index) => (
          <ReviewCard
            key={`${review.name}-${index}`}
            name={review.name}
            initials={review.initials}
            city={review.city}
            dest={review.dest}
            text={review.text}
            className={rowStyles.reviews.item}
          />
        ))}
      </div>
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
