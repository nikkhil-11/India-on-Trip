import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import EmailText from "@/components/ui/EmailText";
import PageBanner from "@/components/layout/PageBanner";
import ProseBlocks from "@/components/prose/ProseBlocks";
import PolicyControls from "./PolicyControls";
import { EMAIL, EMAIL_LABEL, PHONE, PHONE_LABEL, legalLinks } from "@/data/site";
import type { LegalDocument } from "@/types/legal";

/**
 * Renderer for the three policy pages.
 *
 * Legal copy is read, not browsed, so this layout spends its budget on line
 * length and scan-ability rather than decoration: a single measure capped at
 * 72ch, a numbered section per clause, and a contents rail that sticks beside
 * the text on wide screens and collapses into a disclosure on narrow ones.
 *
 * The section list drives the rail, the anchors and the numbering from the same
 * array, so a clause cannot appear in one and not the others.
 */
export default function LegalDoc({ doc }: { doc: LegalDocument }) {
  const others = legalLinks.filter((link) => link.href !== doc.href);

  return (
    <>
      <PageBanner
        current={doc.title}
        eyebrow={doc.eyebrow}
        title={doc.title}
        lede={doc.lede}
        meta={
          <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-[13px] font-semibold text-white/85">
            <Icon name="calendar" size={16} strokeWidth={2} className="text-yellow" />
            Last updated: {doc.updated}
          </p>
        }
      />

      <div className="container-page section-y">
        <div className="grid gap-12 max-b640:gap-5 b1100:grid-cols-[260px_minmax(0,1fr)] b1100:gap-14">
          {/* Contents, twice over. A nineteen-clause rail would push the
              policy itself most of a screen down a phone, so narrow screens
              get a collapsed <details> and wide ones the sticky rail. Only one
              is ever displayed, so only one is in the accessibility tree. */}
          <div className="b1100:sticky b1100:top-[calc(var(--chrome-h)+24px)] b1100:self-start">
            <nav
              aria-label={`Contents of the ${doc.title}`}
              className="hidden b1100:block"
            >
              <h2 className="mb-3 font-display text-[13px] font-extrabold uppercase tracking-[0.1em] text-muted">
                On this page
              </h2>
              <TocList sections={doc.sections} />
            </nav>

            <nav
              aria-label={`Contents of the ${doc.title}`}
              className="b1100:hidden"
            >
              <details className="rounded-card border border-line bg-light p-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-display text-[15px] font-extrabold text-deep [&::-webkit-details-marker]:hidden">
                  On this page
                  <span className="text-[13px] font-semibold text-muted">
                    {doc.sections.length} sections
                  </span>
                </summary>
                <div className="mt-3 border-t border-line pt-3">
                  <TocList sections={doc.sections} />
                </div>
              </details>
            </nav>
          </div>

          <article className="min-w-0">
            {/* Preflight strips the default paragraph margin, so the gap
                between consecutive intro paragraphs has to be put back here. */}
            <div className="max-w-[72ch] space-y-4">
              {doc.intro.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[16.5px] leading-[1.75] text-body max-b640:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Clauses are collapsed by default.
                Read end to end these three documents run 13 to 19 phone
                screens, which is most of a Terms page spent scrolling past
                clauses that do not apply to you. Collapsed, the whole contract
                is a list of its own headings — still every word of it, since
                nothing here is dropped, just folded. The first clause is left
                open so the page never opens on what looks like an empty page.

                Native <details>, not a scripted panel: it opens without
                JavaScript, is keyboard operable and announced for free, and
                Chrome expands it for find-in-page, which is how someone
                looking for "refund" or "GST" actually reads a policy.
                `PolicyControls` adds expand-all and opens a clause a contents
                link points into. */}
            <PolicyControls count={doc.sections.length} />

            <div className="space-y-3 max-b640:space-y-2.5">
              {doc.sections.map((section, index) => (
                <details
                  key={section.id}
                  id={section.id}
                  data-policy-section=""
                  open={index === 0}
                  className="group scroll-mt-[calc(var(--chrome-h)+24px)] overflow-hidden rounded-card border border-line bg-white"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-3 p-4 max-b640:gap-2.5 max-b640:p-3.5 [&::-webkit-details-marker]:hidden">
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-btn bg-tint font-sans text-[14px] font-extrabold tabular-nums text-primary max-b640:h-7 max-b640:w-7 max-b640:text-[13px]"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>

                    <h2 className="min-w-0 flex-1 font-display text-[17px] font-extrabold leading-[1.35] text-deep max-b640:text-[15.5px]">
                      {section.title}
                    </h2>

                    <span
                      aria-hidden="true"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-btn bg-light text-primary transition-colors group-open:bg-yellow group-open:text-deep max-b640:h-8 max-b640:w-8"
                    >
                      <Icon
                        name="chevron"
                        size={18}
                        strokeWidth={2.4}
                        className="transition-transform group-open:-rotate-180"
                      />
                    </span>
                  </summary>

                  <ProseBlocks
                    blocks={section.blocks}
                    label={section.title}
                    className="max-w-[72ch] border-t border-line p-4 max-b640:p-3.5"
                  />
                </details>
              ))}
            </div>

            {/* Closing: who to contact about this document. */}
            <section className="mt-12 rounded-panel border border-line bg-light p-7 max-b640:mt-6 max-b640:p-5">
              <h2 className="font-display text-[20px] font-extrabold leading-[1.3] text-deep max-b640:text-[18px]">
                {doc.closing.title}
              </h2>
              <p className="mt-2.5 max-w-[60ch] text-[15px] leading-[1.7] text-body max-b640:text-[14.5px]">
                {doc.closing.text}
              </p>

              <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2.5">
                <li className="flex items-center gap-2.5 text-[14.5px] font-semibold text-deep">
                  <Icon name="mail" size={18} className="shrink-0 text-primary" />
                  {EMAIL ? (
                    <a href={`mailto:${EMAIL}`} className="break-words transition-colors hover:text-primary">
                      <EmailText email={EMAIL_LABEL} />
                    </a>
                  ) : (
                    <span>{EMAIL_LABEL}</span>
                  )}
                </li>
                <li className="flex items-center gap-2.5 text-[14.5px] font-semibold text-deep">
                  <Icon name="phone" size={18} className="shrink-0 text-primary" />
                  {PHONE ? (
                    <a
                      href={`tel:${PHONE.replace(/\s/g, "")}`}
                      className="transition-colors hover:text-primary"
                    >
                      {PHONE_LABEL}
                    </a>
                  ) : (
                    <span>{PHONE_LABEL}</span>
                  )}
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/contact" variant="secondary" size="md" iconRight="arrow">
                  Contact the team
                </Button>
              </div>
            </section>

            {/* The other two policies, so a traveller reading one can reach
                the rest without going back to the footer. */}
            <nav aria-label="Other policies" className="mt-10 max-b640:mt-6">
              <h2 className="font-display text-[13px] font-extrabold uppercase tracking-[0.1em] text-muted">
                Other policies
              </h2>
              <ul className="mt-4 grid gap-4 max-b760:grid-cols-1 b760:grid-cols-2">
                {others.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="card-lift flex h-full items-start gap-3.5 rounded-card border border-line bg-white p-5 shadow-card max-b640:p-4"
                    >
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-tint text-primary"
                        aria-hidden="true"
                      >
                        <Icon name={link.icon} size={19} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[15.5px] font-extrabold leading-[1.3] text-deep">
                          {link.label}
                        </span>
                        <span className="mt-1.5 block text-[13.5px] leading-[1.6] text-muted">
                          {link.summary}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </article>
        </div>
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */

function TocList({ sections }: { sections: LegalDocument["sections"] }) {
  return (
    <ol className="space-y-0.5">
      {sections.map((section, index) => (
        <li key={section.id}>
          <Link
            href={`#${section.id}`}
            className="flex gap-2.5 rounded-btn px-2.5 py-2 text-[13.5px] font-semibold leading-[1.45] text-body transition-colors hover:bg-tint hover:text-primary"
          >
            <span className="shrink-0 tabular-nums text-muted">{index + 1}.</span>
            <span>{section.title}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
