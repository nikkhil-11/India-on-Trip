import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import PolicyTable from "@/components/legal/PolicyTable";
import type { ProseBlock } from "@/types/prose";

/**
 * The renderer for a `ProseBlock` list.
 *
 * Shared by the three policy pages and the blog articles. Both are read rather
 * than browsed, so the type here spends its budget on line length and
 * scan-ability rather than decoration — the caller caps the measure, this sets
 * the rhythm inside it.
 *
 * Every size drops a step under 640px through `max-b640:` rather than by
 * shrinking the whole page, because a 16.5px paragraph set for a 1280px column
 * is not the same paragraph on a 360px phone: the leading has to come in with
 * the size or the lines drift apart.
 */
export default function ProseBlocks({
  blocks,
  label,
  className,
}: {
  blocks: ProseBlock[];
  /** Labels any table in the list for a screen reader. */
  label?: string;
  className?: string;
}) {
  return (
    <div className={clsx("space-y-4", className)}>
      {blocks.map((block, index) => (
        <Block key={index} block={block} label={label} />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function Block({ block, label }: { block: ProseBlock; label?: string }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="text-[16.5px] leading-[1.75] text-body max-b640:text-[15px] max-b640:leading-[1.7]">
          {block.text}
        </p>
      );

    case "subheading":
      return (
        <h3 className="!mt-7 font-display text-[18px] font-extrabold leading-[1.35] text-deep max-b640:!mt-5 max-b640:text-[16.5px]">
          {block.text}
        </h3>
      );

    case "list": {
      const tone = block.tone ?? "bullet";

      return (
        <div>
          {block.intro ? (
            <p className="mb-3 text-[16.5px] leading-[1.75] text-body max-b640:text-[15px] max-b640:leading-[1.7]">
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
            <p className="mb-3 text-[16.5px] leading-[1.75] text-body max-b640:text-[15px] max-b640:leading-[1.7]">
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
            <p className="text-[16.5px] leading-[1.75] text-body max-b640:text-[15px] max-b640:leading-[1.7]">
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

    case "quote":
      return (
        <figure className="border-l-[3px] border-yellow bg-light py-4 pl-5 pr-4 max-b640:pl-4">
          <blockquote>
            <p className="font-display text-[17.5px] font-bold leading-[1.5] text-deep max-b640:text-[16px]">
              {block.text}
            </p>
          </blockquote>
          {block.attribution ? (
            <figcaption className="mt-2 text-[13.5px] font-semibold text-muted">
              {block.attribution}
            </figcaption>
          ) : null}
        </figure>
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
export function Note({ tone, text }: { tone: "info" | "warn" | "confirm"; text: string }) {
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
