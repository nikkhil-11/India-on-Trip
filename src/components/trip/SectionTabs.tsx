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
  { id: "payment", label: "Payment Policy" },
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

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting);
        }

        const first = tripSections.find((section) => visible.get(section.id));
        if (first) setActiveId(first.id);
      },
      // Ignores the band hidden behind the header + tab bar, and treats only
      // the upper part of the viewport as "current".
      { rootMargin: "-150px 0px -55% 0px", threshold: 0 },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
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

  // Keep the active tab in view on narrow screens.
  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>(`[data-tab="${activeId}"]`);
    active?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeId]);

  return (
    <nav
      aria-label="Trip sections"
      className="sticky top-[76px] z-40 -mx-6 border-b border-line bg-white px-6"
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
                    "relative flex h-[52px] items-center px-2.5 text-[14.5px] font-bold transition-colors",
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
