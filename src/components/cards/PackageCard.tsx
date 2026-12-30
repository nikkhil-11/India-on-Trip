import Link from "next/link";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import PhotoSlot from "@/components/ui/PhotoSlot";
import { formatPrice, routeEndpoints } from "@/lib/format";
import type { PackageCardItem } from "@/types/package";

/**
 * Package tile used by the homepage Spiti row, the destination-page grid and
 * the related-trips row. The whole card is one link, so the arrow chip is
 * decorative rather than a nested button.
 */
export default function PackageCard({
  item,
  className,
  sizes = "(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw",
}: {
  item: PackageCardItem;
  className?: string;
  sizes?: string;
}) {
  const seasonIcon = item.season === "Winter" ? "snow" : "sun";

  return (
    <article
      className={clsx(
        "card-lift group overflow-hidden rounded-lg2 border border-line bg-white shadow-card",
        className,
      )}
    >
      <Link href={item.href} className="flex h-full flex-col">
        <div className="relative h-[208px] shrink-0 max-b640:h-[160px]">
          <PhotoSlot src={item.image} alt={item.title} sizes={sizes} imgClassName="zoom-img" hideLabel />

          {/*
            `flex-wrap` plus `whitespace-nowrap` on each pill, rather than one
            rigid row. A four-column card is only ~290px wide, and a long badge
            ("Flexible Plans") next to a season pill would otherwise break
            mid-label: the two pills end up different heights, their tops stop
            lining up across the row, and they read as collided. Wrapping the
            row keeps every pill one line tall; when both genuinely will not
            fit, the badge drops to a second line and `ml-auto` keeps it on the
            right rather than letting it jump to the left edge.
          */}
          <div className="absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2">
            {item.season ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/94 px-2.5 py-1 text-[12px] font-bold text-primary">
                <Icon name={seasonIcon} size={14} strokeWidth={2} />
                {item.season}
              </span>
            ) : (
              <span />
            )}

            {item.badge ? (
              <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-yellow px-2.5 py-1 text-[12px] font-bold text-deep">
                <Icon name={item.badge === "Flexible Plans" ? "sliders" : "clock"} size={14} strokeWidth={2} />
                {item.badge}
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 max-b640:p-4">
          {/*
            `min-h-[2.56em]` — two lines of this exact type (2 x the 1.28
            leading), reserved whether the title uses them or not. Titles in a
            row are rarely the same length: "Spiti Valley Winter Group Trip"
            sits on one line while "Spiti Valley 4x4 Winter Self-Drive
            Expedition" takes two, and without a floor the shorter card pulls
            its route and price up by a whole line, so neither the "Round trip
            from ..." row nor the amounts line up across the row. The em unit
            keeps the reservation correct at the 640px breakpoint, where the
            title drops to 17px.
          */}
          <h3 className="min-h-[2.56em] font-display text-[19px] font-extrabold leading-[1.28] text-deep max-b640:text-[17px]">{item.title}</h3>
          {/*
            Where the trip runs, and what it costs — paired on one row because
            they are the two things someone compares across a grid, and reading
            them together ("round trip from Delhi, from ₹17,999") is the whole
            decision in one glance.

            `justify-between` pushes the price to the right margin, so the
            amounts stack down a shared edge and a row of cards can be scanned
            as a price column. `items-end` keeps the route's baseline sitting
            with the amount rather than with the smaller "From" above it. On a
            narrow card the two sides wrap onto separate lines and each keeps
            its own margin.

            Only the start and end are shown. The stops in between are what the
            trip page is for; these two are what a traveller books their own
            flights and trains around.
          */}
          <div className="mt-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1.5">
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[13.5px] leading-[1.5] text-muted">
              <Icon name="route" size={15} strokeWidth={2} className="text-primary" />
              <span className="min-w-0">{routeEndpoints(item.startPoint, item.endPoint)}</span>
            </span>

            {/*
              "+ GST" is appended only when there is a real amount to qualify —
              on a ₹[Price] placeholder it would be qualifying nothing.
            */}
            <span className="flex flex-wrap items-baseline justify-end gap-x-1.5 text-right">
              <span className="text-[13px] font-semibold text-muted">From</span>
              <span className="font-display text-[20px] font-extrabold leading-none text-primary max-b640:text-[18px]">
                {formatPrice(item.priceFrom)}
              </span>
              <span className="text-[13px] leading-[1.5] text-muted">
                {typeof item.priceFrom === "number"
                  ? (item.priceSuffix ?? "per person + GST")
                  : (item.priceSuffix ?? "per person")}
              </span>
            </span>
          </div>

          {/*
            `mt-auto`, not a fixed `mt-5`. Grid rows stretch every card to the
            tallest one, so a card with a short title and a one-line meta left
            its chip and arrow floating halfway up with dead space beneath,
            while its neighbours' sat at the bottom. Pushing the footer down
            lands them all on the same baseline whatever the copy above does.
          */}
          <div className="mt-auto flex items-center justify-between gap-3 pt-6 max-b640:pt-3">
            {item.type ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-tint px-3 py-1.5 text-[12.5px] font-bold text-primary">
                {item.typeIcon ? <Icon name={item.typeIcon} size={15} strokeWidth={2} /> : null}
                {item.type}
              </span>
            ) : (
              <span />
            )}

            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-primary transition-colors duration-200 group-hover:border-yellow group-hover:bg-yellow group-hover:text-deep"
            >
              <Icon name="arrow" size={18} strokeWidth={2} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
