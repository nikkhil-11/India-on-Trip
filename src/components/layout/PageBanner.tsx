import Link from "next/link";
import clsx from "clsx";
import PhotoSlot from "@/components/ui/PhotoSlot";

export type BannerCrumb = { label: string; href?: string };

export type PageBannerProps = {
  /** The trail before the current page. "Home" is prepended for you. */
  crumbs?: BannerCrumb[];
  /** The current page's name, shown as the last, unlinked crumb. */
  current: string;
  eyebrow?: string;
  title: string;
  lede?: string;
  /**
   * `solid` is the flat Deep Blue strip the legal and contact pages use;
   * `photo` lays the same copy over a `PhotoSlot` and the left-to-right
   * scrim, which is what the Spiti landing banner does.
   */
  tone?: "solid" | "photo";
  image?: string;
  imageAlt?: string;
  /** Buttons or chips rendered under the lede. */
  children?: React.ReactNode;
  /** Small print under the heading block, e.g. a "last updated" line. */
  meta?: React.ReactNode;
};

/**
 * The banner every inner page opens with.
 *
 * Breadcrumb, eyebrow, H1 and lede in one place, because four pages were each
 * about to repeat the same twenty lines of markup — and when they drift the
 * only symptom is a page whose heading sits a few pixels off the others.
 *
 * `photo` keeps the fixed height the Spiti banner relies on: a height tied to
 * the viewport would make `next/image` request a different width on every
 * screen, which the SVG photography cannot be resized for anyway.
 */
export default function PageBanner({
  crumbs = [],
  current,
  eyebrow,
  title,
  lede,
  tone = "solid",
  image,
  imageAlt,
  children,
  meta,
}: PageBannerProps) {
  const photo = tone === "photo";

  return (
    <section
      className={clsx(
        "relative bg-deep",
        photo
          ? "h-[400px] max-b640:h-[270px]"
          : "py-14 max-b640:py-7",
      )}
    >
      {photo ? (
        <>
          <PhotoSlot
            src={image}
            alt={imageAlt ?? title}
            sizes="(max-width: 600px) 600px, 100vw"
            priority
            hideLabel
          />
          <span className="scrim-lr absolute inset-0" aria-hidden="true" />
        </>
      ) : null}

      <div
        className={clsx(
          "container-page relative",
          photo && "flex h-full flex-col justify-center",
        )}
      >
        <nav aria-label="Breadcrumb" className="mb-5 max-b640:mb-3">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-white/70">
            <li>
              <Link href="/" className="transition-colors hover:text-yellow">
                Home
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-yellow">
                    {crumb.label}
                  </Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </li>
            ))}
            <li className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-white">{current}</span>
            </li>
          </ol>
        </nav>

        {eyebrow ? <p className="t-eyebrow !text-yellow">{eyebrow}</p> : null}

        <h1 className={clsx("t-h1 !text-white", eyebrow && "mt-3 max-b640:mt-1.5")}>{title}</h1>

        {lede ? (
          <p className="mt-4 max-w-[680px] text-[17px] leading-[1.65] text-white/80 max-b640:mt-2.5 max-b640:text-[14.5px] max-b640:leading-[1.55]">
            {lede}
          </p>
        ) : null}

        {meta ? <div className="mt-5 max-b640:mt-3">{meta}</div> : null}

        {children ? <div className="mt-7 max-b640:mt-4">{children}</div> : null}
      </div>
    </section>
  );
}
