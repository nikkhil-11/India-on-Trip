"use client";

import { useMemo } from "react";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import Select, { type SelectItem } from "@/components/ui/Select";
import { formatPrice } from "@/lib/format";
import { track } from "@/lib/track";
import { batchLabel, findBatch, priceLabel, priceUnit } from "@/lib/trip";
import { whatsappEnabled, whatsappHrefOrFallback } from "@/lib/whatsapp";
import { PHONE, PHONE_LABEL } from "@/data/site";
import type { OccupancyId, Trip } from "@/types/trip";

export type BookingPanelProps = {
  trip: Trip;
  batchId: string | null;
  occupancy: OccupancyId;
  onBatchChange: (batchId: string | null) => void;
  onOccupancyChange: (occupancy: OccupancyId) => void;
  onEnquire: () => void;
  /** Distinguishes the sticky sidebar copy from the inline mobile copy. */
  uid: string;
};

export default function BookingPanel({
  trip,
  batchId,
  occupancy,
  onBatchChange,
  onOccupancyChange,
  onEnquire,
  uid,
}: BookingPanelProps) {
  const batch = findBatch(trip, batchId);

  /**
   * A privately-sold trip has no fixed departures and one sharing basis, so
   * both controls would be empty or single-valued. Derived from the data
   * rather than flagged, so they can never disagree with it.
   */
  const hasBatches = trip.batches.length > 0;
  const hasOccupancyChoice = trip.pricing.occupancy.length > 1;

  /**
   * Status rides along as the dropdown's muted hint instead of being appended
   * to the label, so a sold-out departure reads as one disabled row.
   */
  const batchSelectOptions = useMemo<SelectItem[]>(
    () =>
      trip.batches.map((option) => ({
        value: option.id,
        label: batchLabel(option),
        hint: option.status,
        disabled: option.status === "Sold Out",
      })),
    [trip.batches],
  );

  const price = priceLabel(trip, batchId, occupancy);
  /** Only shown when there is a genuine was-price to strike through. */
  const oldPrice = trip.pricing.oldPrice === null ? null : formatPrice(trip.pricing.oldPrice);

  const waHref = whatsappHrefOrFallback(
    {
      packageName: trip.enquiryConfig.packageName,
      destination: trip.destination,
      batch: batch ? batchLabel(batch) : undefined,
    },
    "#trip-enquiry",
  );

  return (
    <aside className="on-deep rounded-panel bg-deep p-6 text-white max-b640:p-5" aria-labelledby={`${uid}-panel-heading`}>
      <h2 id={`${uid}-panel-heading`} className="sr-only">
        Enquire about this trip
      </h2>

      <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-white/65">Starting from</p>
      <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span className="font-display text-[32px] font-extrabold leading-none text-white max-b640:text-[26px]">{price}</span>
        {oldPrice ? (
          <span className="text-[14px] text-white/60 line-through">{oldPrice}</span>
        ) : null}
      </p>
      <p className="mt-1 text-[13px] text-white/70">{priceUnit(trip)}</p>

      <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/14 px-3 py-1.5 text-[12.5px] font-bold text-yellow">
        <Icon name="tag" size={14} strokeWidth={2} />
        {trip.pricing.offer}
      </p>

      {/* Departure batch */}
      {hasBatches ? (
      <div className="mt-6">
        <label htmlFor={`${uid}-batch`} className="mb-1.5 block text-[13px] font-bold text-white">
          Departure batch
        </label>
        <Select
          id={`${uid}-batch`}
          tone="deep"
          options={batchSelectOptions}
          placeholder="Select a departure"
          value={batchId ?? ""}
          onChange={(value) => onBatchChange(value || null)}
        />
      </div>
      ) : null}

      {/* Occupancy */}
      {hasOccupancyChoice ? (
      <fieldset className="mt-5">
        <legend className="mb-1.5 text-[13px] font-bold text-white">Occupancy</legend>
        <div className="flex gap-1 rounded-btn bg-white/12 p-1">
          {trip.pricing.occupancy.map((option) => {
            const selected = option.id === occupancy;
            return (
              <label
                key={option.id}
                className={clsx(
                  "flex h-11 flex-1 cursor-pointer items-center justify-center rounded-[7px] text-[13.5px] font-bold transition-colors",
                  selected ? "bg-white text-deep" : "text-white/80 hover:bg-white/10",
                )}
              >
                <input
                  type="radio"
                  name={`${uid}-occupancy`}
                  value={option.id}
                  checked={selected}
                  onChange={() => onOccupancyChange(option.id)}
                  className="sr-only"
                />
                {option.short}
                <span className="sr-only"> Sharing</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      ) : null}

      {/* Selected departure */}
      <div className="mt-5 rounded-btn border border-white/18 bg-white/8 p-3.5">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-white/60">
          {hasBatches ? "Selected departure" : "Dates"}
        </p>
        {!hasBatches ? (
          <p className="mt-1.5 text-[14px] font-semibold text-white">You choose — tell us your dates</p>
        ) : batch ? (
          <p className="mt-1.5 text-[14px] font-semibold text-white">
            {batch.start} → {batch.end}
            <span className="text-white/60"> · {batch.status}</span>
          </p>
        ) : (
          <p className="mt-1.5 text-[14px] text-white/70">No departure selected yet</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          track("enquiry_cta_click", {
            cta: "booking_panel",
            source_page: trip.enquiryConfig.sourcePage,
            package_name: trip.enquiryConfig.packageName,
          });
          onEnquire();
        }}
        className="mt-5 inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-btn bg-yellow font-sans text-[16px] font-bold text-deep transition-colors hover:bg-[#F0C800] max-b640:h-12 max-b640:text-[15px]"
      >
        <Icon name="send" size={19} strokeWidth={2} />
        Send Enquiry
      </button>

      <a
        href={waHref}
        onClick={() =>
          track("whatsapp_click", {
            source_page: trip.enquiryConfig.sourcePage,
            variant: "booking_panel",
            package_name: trip.enquiryConfig.packageName,
          })
        }
        {...(waHref.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="mt-3 inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-btn border border-white/55 font-sans text-[16px] font-bold text-white transition-colors hover:bg-white/12 max-b640:h-12 max-b640:text-[15px]"
      >
        <Icon name="whatsapp" size={19} strokeWidth={2} />
        WhatsApp Us
      </a>
      {whatsappEnabled ? null : (
        <p className="mt-2 text-center text-[12px] text-white/60">
          WhatsApp number not configured — this opens the enquiry form
        </p>
      )}

      {PHONE ? (
        <a
          href={`tel:${PHONE.replace(/\s/g, "")}`}
          className="mt-4 flex min-h-11 items-center justify-center gap-2 text-[14px] font-bold text-yellow transition-colors hover:text-white"
        >
          <Icon name="phone" size={17} strokeWidth={2} />
          {PHONE_LABEL}
        </a>
      ) : (
        <p className="mt-4 flex min-h-11 items-center justify-center gap-2 text-[14px] font-semibold text-white/70">
          <Icon name="phone" size={17} strokeWidth={2} />
          Call {PHONE_LABEL}
        </p>
      )}

      <ul className="mt-5 space-y-2.5 border-t border-white/14 pt-5">
        {trip.trust.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-white/85">
            <Icon name="checkcircle" size={17} className="mt-0.5 shrink-0 text-yellow" />
            {point}
          </li>
        ))}
      </ul>

      <p className="mt-5 flex items-start gap-2 rounded-btn bg-white/8 p-3 text-[12.5px] leading-[1.55] text-white/75">
        <Icon name="lock" size={15} className="mt-0.5 shrink-0 text-yellow" />
        Enquiry only — no payment is taken on this page.
      </p>
    </aside>
  );
}
