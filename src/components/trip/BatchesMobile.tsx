"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";
import { useTripState } from "./TripState";
import { batchesByMonth } from "@/lib/trip";
import type { BatchStatus } from "@/types/trip";

/**
 * The batch data stores short month keys ("Jan"); the mobile tab strip spells
 * them out, so the row reads as a calendar rather than a set of codes.
 */
const monthNames: Record<string, string> = {
  Jan: "January",
  Feb: "February",
  Mar: "March",
  Apr: "April",
  May: "May",
  Jun: "June",
  Jul: "July",
  Aug: "August",
  Sep: "September",
  Oct: "October",
  Nov: "November",
  Dec: "December",
};

/** Solid pills, unlike the tinted ones on the wider layout's batch cards. */
const statusPill: Record<BatchStatus, string> = {
  Available: "bg-success text-white",
  "Filling Fast": "bg-[#7A5200] text-white",
  "Sold Out": "bg-[#EEF1F5] text-muted",
};

/**
 * "28 Nov 2026 - 06 Dec 2026" does not fit on one line beside the status pill
 * on a 390px screen, so a range that starts and ends in the same year prints
 * the year once. A range that crosses new year keeps both.
 */
function dateRange(start: string, end: string): string {
  const year = /\s(\d{4})$/.exec(start)?.[1];
  if (year && end.endsWith(year)) return `${start.slice(0, -(year.length + 1))} - ${end}`;
  return `${start} - ${end}`;
}

const statusLabel: Record<BatchStatus, string> = {
  Available: "Seats Available",
  "Filling Fast": "Filling Fast",
  "Sold Out": "Sold Out",
};

/**
 * Phone-only departure calendar: one panel, a scrolling month strip and a slim
 * row per departure. The wide layout's two-column cards carry a price and a
 * Select button beside every date, which stacks into a tall, repetitive block
 * on a narrow screen; here the whole row is the control and the price lives
 * once, in the occupancy table below.
 */
export default function BatchesMobile() {
  const { trip, batchId, month, selectBatch, selectMonth } = useTripState();

  const grouped = batchesByMonth(trip);
  const monthBatches = grouped[month] ?? [];

  /**
   * Keeps the selected month in view when the strip overflows the screen —
   * picking a departure in the booking panel moves this filter too, and that
   * month can sit off-screen. Written as a scrollLeft nudge rather than
   * scrollIntoView, which would also scroll the page to this section on load.
   */
  const stripRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = stripRef.current;
    const scroller = list?.parentElement;
    const active = list?.querySelector<HTMLElement>('[data-active="true"]');
    if (!scroller || !active) return;

    const offset = active.getBoundingClientRect().left - scroller.getBoundingClientRect().left;
    scroller.scrollLeft += offset - (scroller.clientWidth - active.clientWidth) / 2;
  }, [month]);

  return (
    <div className="hidden rounded-panel border border-line bg-white p-4 shadow-card max-b640:block">
      <h3 className="font-display text-[18px] font-extrabold text-deep">Batches Available</h3>

      <div className="-mx-4 mt-3.5 border-t border-line" />

      <div className="-mx-4 overflow-x-auto px-4 no-scrollbar">
        <ul ref={stripRef} className="flex min-w-max gap-5 border-b border-line">
          {trip.batchMonths.map((option) => {
            const active = option === month;
            const count = grouped[option]?.length ?? 0;
            return (
              <li key={option} className="shrink-0">
                <button
                  type="button"
                  data-active={active}
                  onClick={() => selectMonth(option)}
                  aria-pressed={active}
                  className={clsx(
                    "relative flex h-11 items-center text-[14px] font-bold transition-colors",
                    active ? "text-primary" : "text-muted hover:text-primary",
                  )}
                >
                  {monthNames[option] ?? option}
                  <span className="sr-only">
                    {" "}
                    — {count} {count === 1 ? "departure" : "departures"}
                  </span>
                  {active ? (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-primary"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {monthBatches.length === 0 ? (
        <p className="mt-4 text-[14px] text-muted">No departures in {monthNames[month] ?? month}.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {monthBatches.map((batch) => {
            const soldOut = batch.status === "Sold Out";
            const selected = batch.id === batchId;
            return (
              <li key={batch.id}>
                <button
                  type="button"
                  onClick={() => selectBatch(batch.id)}
                  disabled={soldOut}
                  aria-pressed={selected}
                  className={clsx(
                    "flex w-full items-center justify-between gap-3 rounded-card px-4 py-3.5 text-left transition-colors",
                    selected ? "border-2 border-primary bg-tint/50" : "border border-line bg-white",
                    soldOut && "cursor-not-allowed opacity-70",
                  )}
                >
                  <span className="font-display text-[14px] font-extrabold text-deep">
                    {dateRange(batch.start, batch.end)}
                  </span>
                  <span
                    className={clsx(
                      "shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-bold",
                      selected ? "bg-primary text-white" : statusPill[batch.status],
                    )}
                  >
                    {selected ? "Selected" : statusLabel[batch.status]}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
