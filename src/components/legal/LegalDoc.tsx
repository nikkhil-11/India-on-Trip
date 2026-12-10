import Link from "next/link";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import EmailText from "@/components/ui/EmailText";
import PageBanner from "@/components/layout/PageBanner";
import PolicyTable from "./PolicyTable";
import { EMAIL, EMAIL_LABEL, PHONE, PHONE_LABEL, legalLinks } from "@/data/site";
import type { LegalBlock, LegalDocument } from "@/types/legal";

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
        <div className="grid gap-12 max-b640:gap-8 b1100:grid-cols-[260px_minmax(0,1fr)] b1100:gap-14">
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
            {doc.intro.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-[72ch] text-[16.5px] leading-[1.75] text-body max-b640:text-[15px]"
              >
                {paragraph}
              </p>
            ))}

            {doc.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="mt-11 scroll-mt-[calc(var(--chrome-h)+24px)] max-b640:mt-8"
              >
                <h2 className="flex gap-3 font-display text-[22px] font-extrabold leading-[1.25] text-deep max-b640:gap-2.5 max-b640:text-[19px]">
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-btn bg-tint font-sans text-[14px] font-extrabold tabular-nums text-primary max-b640:h-7 max-b640:w-7 max-b640:text-[13px]"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{section.title}</span>
                </h2>

                <div className="mt-4 max-w-[72ch] space-y-4 max-b640:mt-3">
                  {section.blocks.map((block, blockIndex) => (
                    <Block key={blockIndex} block={block} label={section.title} />
                  ))}
                </div>
              </section>
            ))}

            {/* Closing: who to contact about this document. */}
            <section className="mt-12 rounded-panel border border-line bg-light p-7 max-b640:mt-9 max-b640:p-5">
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
            <nav aria-label="Other policies" className="mt-10 max-b640:mt-8">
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

function Block({ block, label }: { block: LegalBlock; label: string }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="text-[16.5px] leading-[1.75] text-body max-b640:text-[15px]">{block.text}</p>
      );

    case "list": {
      const tone = block.tone ?? "bullet";

      return (
        <div>
          {block.intro ? (
            <p className="mb-3 text-[16.5px] leading-[1.75] text-body max-b640:text-[15px]">
              {block.intro}
            </p>
          ) : null}
          <ul className="space-y-2.5">
            {block.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                {tone === "bullet" ? (
                  <span
                    className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                ) : (
                  <Icon
                    name={tone === "check" ? "checkcircle" : "cross"}
                    size={18}
                    className={clsx(
                      "mt-[3px] shrink-0",
                      tone === "check" ? "text-success" : "text-danger",
                    )}
                  />
                )}
                <span className="text-[15.5px] leading-[1.7] text-body max-b640:text-[14.5px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case "pairs":
      return (
        <div>
          {block.intro ? (
            <p className="mb-3 text-[16.5px] leading-[1.75] text-body max-b640:text-[15px]">
              {block.intro}
            </p>
          ) : null}
          <dl className="space-y-3">
            {block.items.map((item) => (
              <div
                key={item.label}
                className="rounded-card border border-line bg-white p-4 shadow-card"
              >
                <dt className="font-display text-[14.5px] font-extrabold leading-[1.35] text-deep">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-[14.5px] leading-[1.7] text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      );

    case "table":
      return (
        <div>
          {block.intro ? (
            <p className="text-[16.5px] leading-[1.75] text-body max-b640:text-[15px]">
              {block.intro}
            </p>
          ) : null}
          <PolicyTable
            columns={block.columns}
            rows={block.rows}
            note={block.note}
            label={label}
          />
        </div>
      );

    case "note":
      return <Note tone={block.tone} text={block.text} />;
  }
}

const noteStyles = {
  info: {
    wrapper: "border-line bg-light",
    icon: "text-primary",
    text: "text-body",
    name: "info" as const,
  },
  warn: {
    wrapper: "border-[#E8D9A6] bg-[#FFF8E6]",
    icon: "text-[#7A5200]",
    text: "text-[#5C4600]",
    name: "alert" as const,
  },
  confirm: {
    wrapper: "border-2 border-dashed border-[#E0C64B] bg-[#FFF8D6]",
    icon: "text-[#7A5200]",
    text: "text-[#5C4600]",
    name: "alert" as const,
  },
};

/**
 * The `confirm` variant deliberately matches the dashed-amber panel the
 * enquiry form and the sample batch tables use, so an unconfirmed figure looks
 * the same wherever it appears on the site instead of being mistaken for a
 * design flourish on this page alone.
 */
function Note({ tone, text }: { tone: "info" | "warn" | "confirm"; text: string }) {
  const style = noteStyles[tone];

  return (
    <div className={clsx("rounded-card border p-4", style.wrapper)}>
      <p className={clsx("flex items-start gap-2.5 text-[14.5px] leading-[1.7]", style.text)}>
        <Icon name={style.name} size={18} className={clsx("mt-[3px] shrink-0", style.icon)} />
        <span>{text}</span>
      </p>
    </div>
  );
}
