import clsx from "clsx";
import Icon from "@/components/ui/Icon";

/**
 * Inclusions / exclusions list with a 4px coloured top border — green
 * check-circles for what's in, red cross-circles for what's not.
 */
export default function InclusionCard({
  id,
  title,
  items,
  tone,
  className,
  titleHiddenOnMobile = false,
}: {
  id?: string;
  title: string;
  items: string[];
  tone: "included" | "excluded";
  className?: string;
  /**
   * Drops the heading to screen readers below 760px, for the tabbed layout
   * where the open tab already carries the same words. The coloured top
   * border still says which list this is.
   */
  titleHiddenOnMobile?: boolean;
}) {
  const included = tone === "included";

  return (
    <div
      id={id}
      className={clsx(
        "spy-section rounded-panel border border-line bg-white p-6 shadow-card max-b640:p-4",
        included ? "border-t-4 border-t-success" : "border-t-4 border-t-danger",
        className,
      )}
    >
      <h3
        className={clsx(
          "flex items-center gap-2.5 font-display text-[19px] font-extrabold text-deep max-b640:text-[17px]",
          titleHiddenOnMobile && "max-b760:sr-only",
        )}
      >
        <Icon
          name={included ? "checkcircle" : "cross"}
          size={22}
          className={included ? "text-success" : "text-danger"}
        />
        {title}
      </h3>

      <ul
        className={clsx(
          "mt-5 space-y-3 max-b640:mt-4 max-b640:space-y-2.5",
          titleHiddenOnMobile && "max-b760:mt-0",
        )}
      >
        {items.map((item, index) => (
          <li key={`${item}-${index}`} className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-body">
            <Icon
              name={included ? "checkcircle" : "cross"}
              size={18}
              className={clsx("mt-0.5 shrink-0", included ? "text-success" : "text-danger")}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
