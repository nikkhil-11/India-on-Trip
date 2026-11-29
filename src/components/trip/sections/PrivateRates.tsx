import Icon from "@/components/ui/Icon";
import { formatPrice } from "@/lib/format";
import type { Trip } from "@/types/trip";

/**
 * Rate table for privately-sold trips, shown where the fixed-departure
 * calendar sits on a group trip.
 *
 * A private trip is priced per group size and pickup city rather than per
 * occupancy, and runs on the traveller's own dates, so neither the batch
 * calendar nor the occupancy picker has anything to say about it.
 *
 * Keeps `id="batches"` so the sticky section tabs and their scroll-spy keep
 * working unchanged — only the tab's label differs.
 */
export default function PrivateRates({ trip }: { trip: Trip }) {
  const rates = trip.privateRates;
  if (!rates) return null;

  return (
    <section id="batches" className="spy-section mt-14">
      <h2 className="t-h2">Pricing</h2>
      <p className="mt-2 text-[15px] text-muted">{rates.basis}</p>

      <div className="mt-6 grid grid-cols-2 gap-6 max-b760:grid-cols-1">
        {rates.tables.map((table) => (
          <div
            key={table.origin}
            className="overflow-hidden rounded-card border border-line bg-white shadow-card"
          >
            <div className="border-b border-line bg-light px-5 py-3.5">
              <h3 className="font-display text-[16px] font-extrabold text-deep">{table.origin}</h3>
              <p className="mt-0.5 text-[13px] text-muted">{table.vehicle}</p>
            </div>

            <dl className="divide-y divide-line">
              {table.rows.map((row) => (
                <div key={row.size} className="flex items-baseline justify-between gap-4 px-5 py-3.5">
                  <dt className="text-[14.5px] font-semibold text-body">{row.size}</dt>
                  <dd className="text-right">
                    <span className="font-display text-[18px] font-extrabold text-deep">
                      {formatPrice(row.price)}
                    </span>
                    <span className="ml-1.5 text-[12.5px] text-muted">per person</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <p className="mt-5 flex items-start gap-2.5 rounded-btn bg-tint px-4 py-3 text-[14px] leading-[1.6] text-body">
        <Icon name="users" size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-primary" />
        {rates.larger}
      </p>

      {rates.note ? (
        <p className="mt-3 flex items-start gap-2.5 rounded-btn bg-[#FFF8D6] px-4 py-3 text-[14px] leading-[1.6] text-[#5C4600]">
          <Icon name="info" size={18} strokeWidth={2} className="mt-0.5 shrink-0" />
          {rates.note}
        </p>
      ) : null}
    </section>
  );
}
