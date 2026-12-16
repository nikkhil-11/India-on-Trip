/**
 * The block vocabulary every long-form page on the site is written in.
 *
 * The three policy pages and the blog articles are both data rather than
 * markup, for the same reason the trips are: the table of contents, the
 * in-page anchors, the section numbering and the page's JSON-LD are all
 * derived from one list, so adding a clause or a paragraph cannot leave the
 * contents rail pointing at a section that no longer exists.
 *
 * One union serves both, so a table renders identically whether it is a refund
 * slab on the cancellation policy or a packing grid in an article — there is
 * one responsive table implementation on the site, not two that drift.
 *
 * Every figure a traveller could be held to — a refund percentage, a deadline,
 * a gateway charge — stays a visible bracketed placeholder until the owner
 * confirms it. An invented cancellation slab on a policy page is worse than an
 * obvious gap, because a traveller can hold us to it.
 */

export type ProseBlock =
  /** A paragraph. */
  | { kind: "text"; text: string }
  /**
   * A sub-heading inside a numbered section — an H3 under the section's H2.
   * Used by articles, which run longer than a policy clause and need a second
   * level; the policy pages have no use for it and do not carry any.
   */
  | { kind: "subheading"; text: string }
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
   * A pulled-out line. Articles use it to lift the one sentence a reader
   * should leave with; it is never a testimonial, which has its own component.
   */
  | { kind: "quote"; text: string; attribution?: string }
  /**
   * A callout. `confirm` is the project's standard "this is not settled yet"
   * panel, and renders in the same dashed-amber styling as the sample-data
   * notices elsewhere on the site.
   */
  | { kind: "note"; tone: "info" | "warn" | "confirm"; text: string };

/** A numbered section of a policy page or an article. */
export type ProseSection = {
  /** Anchor id; also the contents-rail link target. */
  id: string;
  title: string;
  blocks: ProseBlock[];
};
