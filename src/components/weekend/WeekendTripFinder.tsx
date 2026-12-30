"use client";

import { useState } from "react";
import FilterChip from "@/components/ui/FilterChip";
import SectionHeading from "@/components/ui/SectionHeading";
import WeekendTripCard from "@/components/cards/WeekendTripCard";
import {
  weekendDurationFilters,
  weekendDurationNotes,
  weekendTrips,
  type WeekendDurationFilter,
} from "@/data/weekend";

/**
 * The "Popular weekend destinations" listing: a duration filter over the same
 * cards the homepage rows render. Every card keeps its own image, copy and
 * enquiry link; this component only decides which ones are on screen.
 */
export default function WeekendTripFinder() {
  const [duration, setDuration] = useState<WeekendDurationFilter>("All");

  const visible =
    duration === "All" ? weekendTrips : weekendTrips.filter((item) => item.duration === duration);

  function countFor(value: WeekendDurationFilter) {
    return value === "All"
      ? weekendTrips.length
      : weekendTrips.filter((item) => item.duration === value).length;
  }

  return (
    <section id="weekend-listing" className="section-y scroll-mt-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Popular Destinations"
          title="Pick Your Weekend Escape"
          subtitle="Hand-picked hill routes for friends, couples and solo travellers. Open any trip to send us an enquiry for it."
          align="center"
          id="weekend-listing-heading"
        />

        <div
          role="group"
          aria-label="Filter trips by duration"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 max-b640:mt-5"
        >
          {weekendDurationFilters.map((option) => (
            <FilterChip
              key={option.value}
              pressed={duration === option.value}
              onClick={() => setDuration(option.value)}
              label={
                <>
                  {option.label}
                  <span
                    className={
                      duration === option.value
                        ? "rounded-full bg-white/20 px-2 py-0.5 text-[12px]"
                        : "rounded-full bg-light px-2 py-0.5 text-[12px] text-muted"
                    }
                  >
                    {countFor(option.value)}
                  </span>
                </>
              }
            />
          ))}
        </div>

        <p
          role="status"
          className="mx-auto mt-4 max-w-[560px] text-center text-[14.5px] leading-[1.6] text-muted max-b640:mt-3 max-b640:text-[13.5px]"
        >
          {weekendDurationNotes[duration]}
        </p>

        <div className="mt-10 grid grid-cols-3 gap-6 max-b1024:grid-cols-2 max-b640:mt-6 max-b640:grid-cols-1 max-b640:gap-4">
          {visible.map((item) => (
            <WeekendTripCard
              key={item.title}
              item={item}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
