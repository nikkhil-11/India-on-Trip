"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import InclusionCard from "./InclusionCard";

type Pane = "included" | "excluded";

/**
 * Inclusions and exclusions, side by side on desktop and behind a two-way tab
 * on a phone.
 *
 * Stacked, the two lists run to well over a screen and a half, so a visitor
 * scrolling for Batches has to wade through both. The tab shows one list at a
 * time and roughly halves the section.
 *
 * Both cards stay in the DOM at every width — the inactive one is hidden with
 * `max-b760:hidden`, so above 760px the class never applies and the pair
 * renders side by side exactly as before, with no media query read in JS and
 * nothing for hydration to disagree about.
 *
 * The 760px cutoff is where the grid drops to one column: that is the point
 * from which the second card costs a full extra screen of scrolling.
 */
export default function InclusionsTabs({
  inclusions,
  exclusions,
}: {
  inclusions: string[];
  exclusions: string[];
}) {
  const [pane, setPane] = useState<Pane>("included");

  /*
    The section rail above the page carries its own Exclusions tab pointing at
    `#exclusions`. On a phone that card may be the hidden one, and a browser
    will not scroll to a `display: none` target — so the jump has to be taken
    over: reveal the card first, then scroll to it.

    `offsetParent === null` is the test for "currently hidden", which keeps
    this to the one case that needs it. On desktop, and on a phone when the
    exclusions tab is already the open one, the plain anchor is left alone.
  */
  useEffect(() => {
    const reveal = (card: HTMLElement) => {
      setPane("excluded");
      /*
        Scrolls to the section rather than the card itself. The card alone
        puts the switcher just above the fold, so the visitor lands on a list
        with no sign of which tab is open or how to get back to the other one.
        One frame first, for React to unhide the card; scroll-margin-top on
        `.spy-section` keeps the heading clear of the sticky chrome.
      */
      const target = card.closest("section") ?? card;
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    };

    if (window.location.hash === "#exclusions") {
      const card = document.getElementById("exclusions");
      if (card && card.offsetParent === null) reveal(card);
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>(
        'a[href="#inclusions"], a[href="#exclusions"]',
      );
      if (!link) return;

      if (link.getAttribute("href") === "#inclusions") {
        // Landing on the section with the other list open reads as a dead end.
        setPane("included");
        return;
      }

      const card = document.getElementById("exclusions");
      if (!card || card.offsetParent !== null) return;

      event.preventDefault();
      history.replaceState(null, "", "#exclusions");
      reveal(card);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <div
        role="group"
        aria-label="Show included or excluded items"
        className="mt-5 hidden rounded-btn border border-line bg-light p-1 max-b760:grid max-b760:grid-cols-2 max-b760:gap-1"
      >
        {([
          { id: "included", label: "Included", icon: "checkcircle", count: inclusions.length },
          { id: "excluded", label: "Not included", icon: "cross", count: exclusions.length },
        ] as const).map((tab) => {
          const active = pane === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPane(tab.id)}
              aria-pressed={active}
              className={clsx(
                "flex min-h-11 items-center justify-center gap-2 rounded-[7px] px-3 text-[14px] font-bold transition-colors",
                active
                  ? "bg-white text-deep shadow-card"
                  : "text-muted hover:text-primary",
              )}
            >
              <Icon
                name={tab.icon}
                size={17}
                className={clsx(
                  active && (tab.id === "included" ? "text-success" : "text-danger"),
                )}
              />
              {tab.label}
              <span
                className={clsx(
                  "text-[13px] font-extrabold tabular-nums",
                  active ? "text-muted" : "text-muted/70",
                )}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6 max-b760:mt-3 max-b760:grid-cols-1 max-b640:gap-3">
        <InclusionCard
          title="What's included"
          items={inclusions}
          tone="included"
          titleHiddenOnMobile
          className={clsx(pane !== "included" && "max-b760:hidden")}
        />
        <InclusionCard
          id="exclusions"
          title="What's not included"
          items={exclusions}
          tone="excluded"
          titleHiddenOnMobile
          className={clsx(pane !== "excluded" && "max-b760:hidden")}
        />
      </div>
    </>
  );
}
