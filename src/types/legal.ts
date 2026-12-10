/**
 * The shape of a policy page.
 *
 * The three legal pages are data, not markup, for the same reason the trips
 * are: the table of contents, the in-page anchors, the section numbering and
 * the page's JSON-LD are all derived from one list, so adding a clause cannot
 * leave the contents rail pointing at a section that no longer exists.
 *
 * Every figure a traveller could be held to — a refund percentage, a deadline,
 * a gateway charge — stays a visible bracketed placeholder until the owner
 * confirms it. An invented cancellation slab on a policy page is worse than an
 * obvious gap, because a traveller can hold us to it.
 */

export type LegalBlock =
  /** A paragraph. */
  | { kind: "text"; text: string }
  /** A bulleted list, optionally introduced by a line of its own. */
  | {
      kind: "list";
      intro?: string;
      items: string[];
      /** `check` and `cross` mark what is and is not covered. */
      tone?: "bullet" | "check" | "cross";
    }
  /** Label/value rows — used for definitions and "what we do with it" pairs. */
  | { kind: "pairs"; intro?: string; items: { label: string; text: string }[] }
  /** A comparison table. Stacks into cards under 640px. */
  | {
      kind: "table";
      intro?: string;
      columns: string[];
      rows: string[][];
      note?: string;
    }
  /**
   * A callout. `confirm` is the project's standard "this is not settled yet"
   * panel, and renders in the same dashed-amber styling as the sample-data
   * notices elsewhere on the site.
   */
  | { kind: "note"; tone: "info" | "warn" | "confirm"; text: string };

export type LegalSection = {
  /** Anchor id; also the contents-rail link target. */
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  /** Route path, e.g. `/privacy-policy`. */
  href: string;
  /** H1. */
  title: string;
  eyebrow: string;
  lede: string;
  metaTitle: string;
  metaDescription: string;
  /** Shown in the banner. Bracketed until the owner sets a real date. */
  updated: string;
  /** Paragraphs above the first numbered section. */
  intro: string[];
  sections: LegalSection[];
  /** The closing "questions about this?" panel. */
  closing: { title: string; text: string };
};
