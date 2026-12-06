"use client";

import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import BatchRow from "../BatchRow";
import BatchesMobile from "../BatchesMobile";
import { useTripState } from "../TripState";
import { batchesByMonth, priceLabel } from "@/lib/trip";

export default function BatchesSection() {
  const { trip, batchId, occupancy, month, selectBatch, selectOccupancy, selectMonth } = useTripState();

  const grouped = batchesByMonth(trip);
  const monthBatches = grouped[month] ?? [];

  return (
    <section id="batches" className="spy-section mt-14 max-b640:mt-10">
      {/* On phones the panel below carries its own "Batches Available" title,
          so this one is kept for structure and screen readers only. */}
      <h2 className="t-h2 max-b640:sr-only">Batches &amp; Pricing</h2>

      <BatchesMobile />

      {/* Month filter — replaced by the mobile panel below 640px. */}
      <ul className="mt-6 flex flex-wrap gap-2.5 max-b640:hidden">
        {trip.batchMonths.map((option) => {
          const count = grouped[option]?.length ?? 0;
          const active = option === month;
          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => selectMonth(option)}
                aria-pressed={active}
                className={clsx(
                  "inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-[14px] font-bold transition-colors",
                  active
                    ? "border-primary bg-primary text-white"
                    : "border-field bg-white text-body hover:border-primary hover:text-primary",
                )}
              >
                {option}
                <span className={active ? "text-white/75" : "text-muted"}>({count})</span>
              </button>
            </li>
          );
        })}
      </ul>

      <ul className="mt-6 grid grid-cols-2 gap-4 max-b760:grid-cols-1 max-b640:hidden">
        {monthBatches.map((batch) => (
          <BatchRow
            key={batch.id}
            batch={batch}
            price={priceLabel(trip, batch.id, occupancy)}
            selected={batch.id === batchId}
            onSelect={() => selectBatch(batch.id)}
          />
        ))}
      </ul>

      {/* Occupancy pricing — table from 640px up, stacked rows below. Three
          padded columns need ~460px, so on a phone the table could only be
          shown by scrolling it sideways, which pushed the Select button off
          the edge. */}
      <div className="mt-10 rounded-panel border border-line max-b640:hidden">
        <table className="w-full border-collapse text-left">
          <caption className="bg-white px-5 pt-5 text-left font-display text-[16px] font-extrabold text-deep">
            Occupancy pricing · per person
          </caption>
          <thead>
            <tr className="bg-light">
              <th scope="col" className="px-5 py-3 text-[12.5px] font-extrabold uppercase tracking-[0.06em] text-muted">
                Occupancy
              </th>
              <th scope="col" className="px-5 py-3 text-[12.5px] font-extrabold uppercase tracking-[0.06em] text-muted">
                Per person
              </th>
              <th scope="col" className="px-5 py-3 text-[12.5px] font-extrabold uppercase tracking-[0.06em] text-muted">
                Select
              </th>
            </tr>
          </thead>
          <tbody>
            {trip.pricing.occupancy.map((row) => {
              const selected = row.id === occupancy;
              const inputId = `${trip.slug}-occ-${row.id}`;
              return (
                <tr key={row.id} className={clsx("border-t border-line", selected && "bg-tint/60")}>
                  <th scope="row" className="px-5 py-4 text-[14.5px] font-bold text-deep">
                    {row.label}
                    {row.note ? (
                      <span className="mt-0.5 block text-[12px] font-semibold text-muted">{row.note}</span>
                    ) : null}
                  </th>
                  <td className="px-5 py-4 text-[14.5px] font-bold text-deep">
                    {priceLabel(trip, batchId, row.id)}
                  </td>
                  <td className="px-5 py-4">
                    <label
                      htmlFor={inputId}
                      className={clsx(
                        "inline-flex h-11 cursor-pointer items-center gap-2 rounded-btn border px-3.5 text-[13.5px] font-bold transition-colors",
                        selected
                          ? "border-primary bg-primary text-white"
                          : "border-field bg-white text-primary hover:bg-tint",
                      )}
                    >
                      <input
                        id={inputId}
                        type="radio"
                        name={`${trip.slug}-occupancy-table`}
                        checked={selected}
                        onChange={() => selectOccupancy(row.id)}
                        className="sr-only"
                      />
                      {selected ? <Icon name="check" size={15} strokeWidth={2.4} /> : null}
                      {selected ? "Selected" : "Select"}
                    </label>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-line bg-light">
              <th scope="row" className="px-5 py-3.5 text-[13.5px] font-bold text-deep">
                GST
              </th>
              <td colSpan={2} className="px-5 py-3.5 text-[13.5px] font-semibold text-body">
                {trip.pricing.gst}
              </td>
            </tr>
            <tr className="border-t border-line bg-light">
              <th scope="row" className="px-5 py-3.5 text-[13.5px] font-bold text-deep">
                Booking amount
              </th>
              <td colSpan={2} className="px-5 py-3.5 text-[13.5px] font-semibold text-body">
                {trip.pricing.booking}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Phone layout: each occupancy is a full-width row that is itself the
          control, so no separate Select column has to fit. */}
      <div className="mt-6 hidden rounded-panel border border-line bg-white p-4 shadow-card max-b640:block">
        <h3 className="font-display text-[16px] font-extrabold text-deep">Occupancy pricing · per person</h3>

        <ul className="mt-3.5 space-y-3">
          {trip.pricing.occupancy.map((row) => {
            const selected = row.id === occupancy;
            return (
              <li key={row.id}>
                <button
                  type="button"
                  onClick={() => selectOccupancy(row.id)}
                  aria-pressed={selected}
                  className={clsx(
                    "flex w-full items-center justify-between gap-3 rounded-card px-4 py-3.5 text-left transition-colors",
                    selected ? "border-2 border-primary bg-tint/50" : "border border-line bg-white",
                  )}
                >
                  <span className="min-w-0">
                    <span className="block font-display text-[14px] font-extrabold text-deep">
                      {row.label}
                    </span>
                    {row.note ? (
                      <span className="mt-0.5 block text-[11.5px] font-semibold text-muted">
                        {row.note}
                      </span>
                    ) : null}
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-display text-[15px] font-extrabold text-deep">
                      {priceLabel(trip, batchId, row.id)}
                    </span>
                    <span
                      className={clsx(
                        "mt-0.5 inline-flex items-center gap-1 text-[11.5px] font-bold",
                        selected ? "text-primary" : "text-muted",
                      )}
                    >
                      {selected ? <Icon name="check" size={13} strokeWidth={2.4} /> : null}
                      {selected ? "Selected" : "Select"}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <dl className="-mx-4 mt-4 border-t border-line px-4 pt-3.5 text-[13px]">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="font-bold text-deep">GST</dt>
            <dd className="text-right font-semibold text-body">{trip.pricing.gst}</dd>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-3">
            <dt className="font-bold text-deep">Booking amount</dt>
            <dd className="text-right font-semibold text-body">{trip.pricing.booking}</dd>
          </div>
        </dl>
      </div>

      {trip.pricing.note ? (
        <p className="mt-3 text-[12.5px] text-muted">{trip.pricing.note}</p>
      ) : null}

      <p className="mt-3 text-[12.5px] text-muted">
        Selecting a departure or occupancy here updates the enquiry form — no payment is taken on this site.
      </p>
    </section>
  );
}
