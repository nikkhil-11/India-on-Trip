import type { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import { imageCredits } from "@/data/imageCredits";
import { site } from "@/data/site";

const title = "Photo Credits";
const description =
  "The photographers and licences behind the photographs on this site, with a link to each original.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/photo-credits" },
  openGraph: { url: "/photo-credits", title: `${title} | ${site.name}`, description },
};

/**
 * Attribution page for the openly licensed photography.
 *
 * Most destination photographs are Creative Commons frames from Wikimedia
 * Commons. CC BY and CC BY-SA both require the author, the licence and a link
 * to the original to be reachable from wherever the photo is shown, which is
 * what this page is: one row per file, generated from
 * `src/data/imageCredits.ts`, linked from the footer on every page.
 */
export default function Page() {
  return (
    <>
      <PageBanner
        current={title}
        eyebrow="Attribution"
        title={title}
        lede="Many of the destination photographs on this site are the work of photographers who published them under open licences. This page names each one."
      />

      <div className="container-page section-y">
        <div className="mx-auto max-w-[840px]">
          <p className="text-[15.5px] leading-[1.75] text-body">
            Each photograph below was cropped and resized for the page it appears on; the
            link goes to the unaltered original and its licence terms. Photographs not
            listed here are the company&rsquo;s own.
          </p>

          <ul className="mt-8 divide-y divide-line rounded-panel border border-line bg-white shadow-card">
            {imageCredits.map((credit) => (
              <li key={credit.file} className="grid gap-1 px-5 py-4 max-b640:px-4">
                <p className="text-[15px] font-bold text-deep">{credit.title}</p>
                <p className="text-[14px] leading-[1.6] text-body">
                  {credit.author}
                  {" · "}
                  <a
                    href={credit.licenseUrl}
                    rel="license noopener"
                    target="_blank"
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    {credit.license}
                  </a>
                  {" · "}
                  <a
                    href={credit.sourceUrl}
                    rel="noopener"
                    target="_blank"
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    Original on Wikimedia Commons
                  </a>
                </p>
                <p className="text-[12.5px] text-muted">
                  Used as <code className="rounded bg-light px-1 py-0.5">{credit.file}</code>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
