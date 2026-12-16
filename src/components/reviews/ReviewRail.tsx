"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import Icon from "@/components/ui/Icon";
import GoogleReviewCard from "@/components/cards/GoogleReviewCard";
import type { GoogleReview } from "@/data/reviews";

/**
 * A horizontal slider of Google review cards, shared by the homepage section
 * and every trip page.
 *
 * The rail is a plain overflow container rather than a carousel library, so
 * touch swipe, trackpad scroll and keyboard all work on their own; the arrows
 * only drive `scrollBy`. Scroll snapping makes it come to rest on a card edge.
 *
 * There is deliberately no autoplay: the hero slider already moves on a timer,
 * and a review has to sit still long enough to be read.
 */
export type ReviewRailProps = {
  reviews: GoogleReview[];
  /**
   * Width classes for one card, which is what decides how many are visible.
   * Each consumer sets its own because the homepage runs full-bleed while a
   * trip page is squeezed beside the booking panel.
   */
  itemClassName: string;
  /** Accessible name for the scroll region. */
  label: string;
  /** The heading block that sits to the left of the arrows. */
  header: ReactNode;
};

export default function ReviewRail({ reviews, itemClassName, label, header }: ReviewRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<number | undefined>(undefined);
  const railId = useId();

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);
  const [thumb, setThumb] = useState(0.3);

  const sync = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    // 2px of slack: sub-pixel layout can leave scrollLeft a fraction short of
    // its maximum, which would otherwise keep the "next" arrow enabled at the
    // end of the rail. The start needs no such offset because the rail sets
    // `scroll-pl` to match its own padding, which puts the first snap point
    // at scrollLeft 0 — without it mandatory snapping parks the rail at the
    // padding width and the "previous" arrow never returns to disabled.
    const max = rail.scrollWidth - rail.clientWidth;
    setAtStart(rail.scrollLeft <= 2);
    setAtEnd(rail.scrollLeft >= max - 2);
    setProgress(max > 0 ? rail.scrollLeft / max : 0);
    // The thumb is sized like a real scrollbar: the share of the rail on screen.
    setThumb(rail.scrollWidth > 0 ? rail.clientWidth / rail.scrollWidth : 1);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    sync();
    rail.addEventListener("scroll", sync, { passive: true });

    // Card width changes at every breakpoint, so how far the rail can scroll —
    // and whether it can scroll at all — has to be recomputed on resize.
    const observer = new ResizeObserver(sync);
    observer.observe(rail);

    return () => {
      rail.removeEventListener("scroll", sync);
      observer.disconnect();
      window.clearTimeout(settleTimer.current);
    };
  }, [sync]);

  /**
   * Scrolls by exactly one card. Both the card width and the gap change at
   * the breakpoints, so each is measured rather than assumed — a hardcoded
   * gap would drift by a card every few pages on one of the layouts.
   */
  const page = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;

    const card = rail.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const step = card ? card.offsetWidth + gap : rail.clientWidth;

    rail.scrollBy({ left: step * direction, behavior: "smooth" });

    // The scroll listener is what normally keeps the arrows in step, but it is
    // the control's only source of truth and a missed event would strand the
    // rail with a wrongly disabled arrow. Re-reading the position once the
    // smooth scroll has had time to settle makes the arrows self-correcting.
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(sync, 500);
  };

  // Sitting at both ends at once means every card already fits, so there is
  // nothing to drive — a trip page with two reviews on a two-up layout.
  const scrollable = !(atStart && atEnd);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        {header}

        {scrollable ? (
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => page(-1)}
              disabled={atStart}
              aria-label="Previous reviews"
              aria-controls={railId}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-primary transition-colors hover:bg-light disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
            >
              <Icon name="left" size={19} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => page(1)}
              disabled={atEnd}
              aria-label="Next reviews"
              aria-controls={railId}
              className="grid h-11 w-11 place-items-center rounded-full bg-yellow text-deep transition-colors hover:bg-[#F0C800] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-yellow"
            >
              <Icon name="right" size={19} strokeWidth={2} />
            </button>
          </div>
        ) : null}
      </div>

      <div
        ref={railRef}
        id={railId}
        role="group"
        aria-label={label}
        tabIndex={0}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] scroll-pl-[var(--gutter)] pb-2 mx-[calc(var(--gutter)*-1)] b640:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review) => (
          <GoogleReviewCard key={review.id} review={review} className={itemClassName} />
        ))}
      </div>

      {/* Scroll position, mirroring the rail. Decorative: the arrows and the
          rail itself already carry the accessible affordances. */}
      {scrollable ? (
        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div
            className="h-full rounded-full bg-primary transition-[margin] duration-150"
            style={{
              width: `${thumb * 100}%`,
              marginInlineStart: `${progress * (100 - thumb * 100)}%`,
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
