import type { IconName } from "@/components/ui/Icon";
import type { ProseSection } from "./prose";

/**
 * A blog category.
 *
 * Categories are declared rather than inferred from the posts, so the filter
 * row has a stable order and a category can exist before its first article
 * does. `blog.ts` fails the build if a post names a category that is not
 * declared here, which is the same guard `data/trips/index.ts` puts on slugs.
 */
export type BlogCategory = {
  id: string;
  label: string;
  /** Shown under the heading when the filter is active. */
  blurb: string;
  icon: IconName;
};

export type BlogPost = {
  /** URL segment under /blogs. */
  slug: string;
  title: string;
  /** H1 on the article, where the card title would be too long to set large. */
  heading?: string;
  /** The card excerpt, and the meta description if `metaDescription` is unset. */
  excerpt: string;
  categoryId: string;
  /**
   * Publication date as ISO `YYYY-MM-DD`, or omitted.
   *
   * Omitted is the honest state for an article written from the trip data
   * rather than published on a known day: the card and the article then show no
   * date at all instead of a fabricated one, and both start showing it the
   * moment the owner sets a real value. Nothing in the layout depends on a date
   * being present.
   */
  date?: string;
  /** Minutes, rounded. Derived in `data/blog.ts` from the actual word count. */
  readMinutes: number;
  /** Card and banner photograph. Omit for the brand placeholder art. */
  image?: string;
  imageAlt: string;
  metaTitle?: string;
  metaDescription?: string;
  /** Paragraphs above the first numbered section. */
  intro: string[];
  sections: ProseSection[];
  /**
   * Where the facts in this article came from — a trip data file, the payments
   * page, the about page. Rendered as links at the foot of the article, because
   * an article that restates an itinerary should send the reader to the
   * itinerary rather than become a second copy of it that can drift from it.
   */
  sources?: { label: string; href: string }[];
  /** The closing panel. Falls back to a shared default when unset. */
  cta?: { title: string; text: string; href: string; label: string };
};
