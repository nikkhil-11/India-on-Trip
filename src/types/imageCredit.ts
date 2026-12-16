/** Attribution for one openly licensed photograph, as shown on /photo-credits. */
export type ImageCredit = {
  /** Path under /public, e.g. `/images/gallery/key-monastery-winter.webp`. */
  file: string;
  /** The original's title at its source. */
  title: string;
  author: string;
  /** Short licence name, e.g. `CC BY-SA 4.0`. */
  license: string;
  licenseUrl: string;
  /** The original file's page, where the licence terms are stated. */
  sourceUrl: string;
};
