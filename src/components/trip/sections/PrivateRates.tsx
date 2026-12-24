import Icon from "@/components/ui/Icon";
import { formatPrice } from "@/lib/format";
import type { Trip } from "@/types/trip";

/**
 * Rate tables for trips that are not priced per occupancy, shown where the
 * fixed-departure calendar sits on a group trip.
 *
 * A private trip is quoted on group size and pickup city and runs on the
 * traveller's own dates; a self-drive expedition is quoted on how you join the
 * convoy, with vehicle hire billed per vehicle alongside. Either way the
 * occupancy picker has nothing to choose between, and a month-filtered
 * calendar has nothing to filter.
 *
 * Keeps `id="batches"` so the sticky section tabs and their scroll-spy keep
 * working unchanged — only the tab's label differs.
 */
export default function PrivateRates({ trip }: { trip: Trip }) {
  const rates = trip.privateRates;
  if (!rates) return null;

  return (
    <section id="batches" className="spy-section mt-14 max-b640:mt-7">
      <h2 className="t-h2">Pricing</h2>
      <p className="mt-2 text-[15px] text-muted">{rates.basis}</p>

      <div className="mt-6 grid grid-cols-2 gap-6 max-b760:grid-cols-1">
        {rates.tables.map((table) => (
          <div
            key={table.heading}
            className="overflow-hidden rounded-card border border-line bg-white shadow-card"
          >
            <div className="border-b border-line bg-light px-5 py-3.5">
              <h3 className="font-display text-[16px] font-extrabold text-deep">{table.heading}</h3>
              <p className="mt-0.5 text-[13px] text-muted">{table.caption}</p>
            </div>

            <dl className="divide-y divide-line">
              {table.rows.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4 px-5 py-3.5">
                  <dt className="text-[14.5px] font-semibold text-body">{row.label}</dt>
                  {/* The price and its unit stay on one line; the route label wraps instead. */}
                  <dd className="shrink-0 whitespace-nowrap text-right">
                    <span className="font-display text-[18px] font-extrabold text-deep">
                      {formatPrice(row.price)}
                    </span>
                    {/* Vehicle hire is quoted per vehicle, not per head. */}
                    <span className="ml-1.5 text-[12.5px] text-muted">{table.unit ?? "per person"}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {rates.larger ? (
        <p className="mt-5 flex items-start gap-2.5 rounded-btn bg-tint px-4 py-3 text-[14px] leading-[1.6] text-body">
          <Icon name="users" size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-primary" />
          {rates.larger}
        </p>
      ) : null}

      {rates.notes?.map((note) => (
        <p
          key={note}
          className="mt-3 flex items-start gap-2.5 rounded-btn bg-[#FFF8D6] px-4 py-3 text-[14px] leading-[1.6] text-[#5C4600]"
        >
          <Icon name="info" size={18} strokeWidth={2} className="mt-0.5 shrink-0" />
          {note}
        </p>
      ))}
    </section>
  );
}
