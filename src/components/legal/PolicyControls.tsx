"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";

/** Marks a collapsible policy clause. Set by `LegalDoc` on each `<details>`. */
const SECTION_SELECTOR = "details[data-policy-section]";

function sections(): HTMLDetailsElement[] {
  return Array.from(document.querySelectorAll<HTMLDetailsElement>(SECTION_SELECTOR));
}

/**
 * The expand/collapse control above a policy document, and the behaviour that
 * makes its collapsed clauses reachable.
 *
 * The clauses themselves are plain server-rendered `<details>`: they open on a
 * click, are keyboard operable and are announced correctly with no JavaScript
 * at all, and Chrome expands them for find-in-page, which matters on a document
 * people search for one word — "refund", "GST" — rather than read start to
 * finish. This component only enhances them, so with JS off the page is still
 * a complete, usable policy.
 *
 * What it adds is the two things native `<details>` cannot do alone: a way to
 * open everything at once (for reading in full, or printing), and opening the
 * right clause when a contents link points into a closed one — which is
 * otherwise a link that scrolls to a heading and shows nothing under it.
 */
export default function PolicyControls({ count }: { count: number }) {
  // Starts false to match the server's markup — only the first clause is open
  // on render, so an "expanded" label before hydration would be a lie.
  const [allOpen, setAllOpen] = useState(false);

  useEffect(() => {
    /** Opens the clause a fragment points at, if it is one of ours. */
    function openTarget(rawId: string): HTMLDetailsElement | null {
      const id = safeDecode(rawId);
      if (!id) return null;

      const target = document.getElementById(id);
      const panel = target?.closest<HTMLDetailsElement>(SECTION_SELECTOR);
      if (!panel) return null;

      panel.open = true;
      return panel;
    }

    /*
      Capture phase, and deliberately before the browser's own fragment scroll:
      opening the clause first means the anchor's final position is computed
      against the expanded layout. Open it afterwards and every clause below the
      target shifts down, leaving the reader parked above the one they asked for.
    */
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;

      const link = (event.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      openTarget(href.slice(1));
    }

    /* Covers arriving on a deep link, and the back button moving between
       fragments, neither of which raises a click. */
    function onHashChange() {
      const panel = openTarget(window.location.hash.slice(1));
      if (panel) {
        requestAnimationFrame(() => panel.scrollIntoView({ block: "start" }));
      }
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHashChange);
    if (window.location.hash) onHashChange();

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  function toggleAll() {
    const next = !allOpen;
    sections().forEach((panel) => {
      panel.open = next;
    });
    setAllOpen(next);
  }

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 border-b border-line pb-4 max-b640:mb-4 max-b640:pb-3">
      <p className="text-[13.5px] font-semibold text-muted">
        {count} sections — tap one to read it
      </p>

      <button
        type="button"
        onClick={toggleAll}
        className="inline-flex min-h-11 items-center gap-2 text-[14px] font-bold text-primary transition-colors hover:text-deep"
      >
        <Icon
          name="chevron"
          size={17}
          strokeWidth={2.4}
          className={allOpen ? "-rotate-180 transition-transform" : "transition-transform"}
        />
        {allOpen ? "Collapse all" : "Expand all"}
      </button>
    </div>
  );
}

/** A hand-edited URL can carry a fragment that is not valid percent-encoding. */
function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
