"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export const tripSections = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "inclusions", label: "Inclusions" },
  { id: "exclusions", label: "Exclusions" },
  { id: "batches", label: "Batches" },
  { id: "packing", label: "Things to Pack" },
  { id: "faqs", label: "FAQs" },
] as const;

/**
 * Sticky in-page navigation with an IntersectionObserver scroll-spy.
 *
 * The tabs are plain anchors, so jumping to a section works without JS —
 * `scroll-behavior` and `scroll-margin-top` do the positioning, and the
 * reduced-motion media query turns the smooth scroll off.
 *
 * Active state is the *first* visible section in document order. That is what
 * keeps Inclusions highlighted when Inclusions and Exclusions sit side by side
 * on desktop and are therefore both on screen.
 */
export default function SectionTabs({ batchesLabel }: { batchesLabel?: string }) {
  const [activeId, setActiveId] = useState<string>(tripSections[0].id);
  const [overflow, setOverflow] = useState({ left: false, right: false });
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const visible = new Map<string, boolean>();

    const elements = tripSections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    /*
      Ignores the band hidden behind the sticky chrome (utility bar + nav) and
      this tab bar, and treats only the upper part of the viewport as
      "current".

      The size of that band is read back off `.spy-section`'s own
      scroll-margin-top rather than written out here as a number. That is the
      same `--spy-offset` a `#section` jump lands on, so the heading a jump
      stops at and the tab that lights up cannot disagree — and because the
      chrome and this rail are both shorter on a phone, the one number
      hardcoded here before (a desktop 194px) left the cutoff well below where
      the tabs actually end on a phone and lit the next section early.

      `rootMargin` is fixed once an observer is built, and the offset changes
      at the 640px breakpoint — which a phone turned landscape crosses — so a
      viewport change has to rebuild it.
    */
    let observer: IntersectionObserver | null = null;

    const connect = () => {
      observer?.disconnect();

      const offset =
        (elements.length > 0
          ? Number.parseFloat(getComputedStyle(elements[0]).scrollMarginTop)
          : NaN) || 194;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visible.set(entry.target.id, entry.isIntersecting);
          }

          const first = tripSections.find((section) => visible.get(section.id));
          if (first) setActiveId(first.id);
        },
        { rootMargin: `-${offset}px 0px -55% 0px`, threshold: 0 },
      );

      for (const element of elements) observer.observe(element);
    };

    connect();
    window.addEventListener("resize", connect);

    return () => {
      window.removeEventListener("resize", connect);
      observer?.disconnect();
    };
  }, []);

  /**
   * Tracks whether the rail is scrolled away from either end.
   *
   * The scrollbar is deliberately hidden, so without this a tab past the right
   * edge is invisible with nothing to suggest it exists — which is exactly how
   * FAQs went missing once an eighth tab was added.
   */
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const update = () => {
      const max = list.scrollWidth - list.clientWidth;
      setOverflow({
        left: list.scrollLeft > 1,
        right: max > 1 && list.scrollLeft < max - 1,
      });
    };

    update();
    list.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(list);

    return () => {
      list.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  /**
   * Keep the active tab in view on narrow screens.
   *
   * This moves the rail's own `scrollLeft` by hand instead of calling
   * `scrollIntoView`. That method walks *every* scrollable ancestor, the
   * document included, so on mount — when this bar sits a gallery, a title
   * block and a booking panel below the fold — it dragged the whole page down
   * to the tab bar. Opening a trip from the Spiti grid therefore landed the
   * visitor halfway down the page rather than at its top. Scrolling the list
   * element alone cannot touch the page scroll.
   */
  useEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector<HTMLElement>(`[data-tab="${activeId}"]`);
    if (!list || !active) return;

    const left =
      active.getBoundingClientRect().left -
      list.getBoundingClientRect().left +
      list.scrollLeft;
    const right = left + active.offsetWidth;

    if (left < list.scrollLeft) {
      list.scrollLeft = left;
    } else if (right > list.scrollLeft + list.clientWidth) {
      list.scrollLeft = right - list.clientWidth;
    }
  }, [activeId]);

  return (
    <nav
      aria-label="Trip sections"
      className="sticky top-[var(--chrome-h)] z-40 mx-[calc(var(--gutter)*-1)] px-[var(--gutter)] border-b border-line bg-white"
    >
      <div className="relative">
        {overflow.left ? (
          <span
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent"
            aria-hidden="true"
          />
        ) : null}
        {overflow.right ? (
          <span
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent"
            aria-hidden="true"
          />
        ) : null}

        <ul
          ref={listRef}
          className="flex gap-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tripSections.map((section) => {
            const active = section.id === activeId;
            // A privately-sold trip lists rates, not fixed departures.
            const label =
              section.id === "batches" && batchesLabel
                ? batchesLabel
                : section.label;
            return (
              <li key={section.id} className="shrink-0">
                <a
                  href={`#${section.id}`}
                  data-tab={section.id}
                  aria-current={active ? "true" : undefined}
                  className={clsx(
                    "relative flex h-[52px] items-center px-2.5 text-[14.5px] font-bold transition-colors max-b640:h-12 max-b640:px-2 max-b640:text-[13.5px]",
                    active ? "text-deep" : "text-muted hover:text-primary",
                  )}
                >
                  {label}
                  {active ? (
                    <span
                      className="absolute inset-x-2.5 bottom-0 h-[3px] rounded-t-full bg-yellow"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
