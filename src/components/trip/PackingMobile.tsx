import Icon from "@/components/ui/Icon";
import type { Trip } from "@/types/trip";

/**
 * Phone-only packing list: one panel, one row per category.
 *
 * The wide layout gives every single item its own 44px line with its own
 * icon. Stacked into one column that runs to roughly four screens of
 * scrolling for a list nobody reads end to end on a phone — it sits between
 * the itinerary and the policies, so a visitor heading further down the page
 * has to wade through all of it.
 *
 * Here each category collapses to a line of running text, separated by
 * middots. The items keep their own capitalisation and their internal commas
 * ("Sunscreen, 50+ SPF, and lip balm") stay unambiguous, and the same list
 * fits in about a quarter of the height. The download button above the panel
 * is unchanged, so the tick-off version is still one tap away.
 */
export default function PackingMobile({ packing }: { packing: Trip["packing"] }) {
  return (
    <div className="mt-6 hidden divide-y divide-line rounded-panel border border-line bg-white shadow-card max-b640:block">
      {packing.map((group) => (
        <div key={group.title} className="flex items-start gap-3 p-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-btn bg-tint text-primary" aria-hidden="true">
            <Icon name={group.icon} size={18} />
          </span>

          <p className="text-[13.5px] leading-[1.6] text-body">
            {/* A colon, not a dash: several items carry their own em dash
                ("ID card — Aadhaar, driving licence or passport"). */}
            <span className="font-display font-extrabold text-deep">{group.title}: </span>
            {group.items.join(" · ")}
          </p>
        </div>
      ))}
    </div>
  );
}
