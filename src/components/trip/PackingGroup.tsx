import Icon, { type IconName } from "@/components/ui/Icon";
import packingItemIcon from "./packingItemIcon";

/** Read-only checklist card; every line carries an icon matched to its text. */
export default function PackingGroup({
  title,
  icon,
  items,
}: {
  title: string;
  icon: IconName;
  items: string[];
}) {
  return (
    <section className="rounded-panel border border-line bg-white p-6 shadow-card max-b640:p-4">
      <div className="flex items-center justify-between gap-4">
        <h3 className="flex items-center gap-2.5 font-display text-[18px] font-extrabold text-deep max-b640:gap-2 max-b640:text-[16px]">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-tint text-primary max-b640:h-9 max-b640:w-9" aria-hidden="true">
            <Icon name={icon} size={20} />
          </span>
          {title}
        </h3>

        <p className="shrink-0 rounded-full bg-light px-3 py-1.5 text-[12.5px] font-bold text-muted">
          {items.length} {items.length === 1 ? "item" : "items"}
        </p>
      </div>

      <ul className="mt-5 space-y-1">
        {items.map((item) => (
          <li key={item} className="flex min-h-11 items-start gap-3 py-1.5 text-[14.5px] leading-[1.55] text-body">
            <span className="mt-0.5 text-primary" aria-hidden="true">
              <Icon name={packingItemIcon(item, icon)} size={20} />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
