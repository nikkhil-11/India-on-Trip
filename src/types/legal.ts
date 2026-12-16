import type { ProseBlock, ProseSection } from "./prose";

/**
 * The shape of a policy page.
 *
 * The block vocabulary itself now lives in `types/prose.ts`, shared with the
 * blog articles so there is one table, one callout and one list style across
 * every long-form page. These two aliases are kept so the three policy data
 * files — which are large and name `LegalBlock` throughout — read in their own
 * vocabulary rather than a generic one.
 */
export type LegalBlock = ProseBlock;
export type LegalSection = ProseSection;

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
