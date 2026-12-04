import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { site } from "@/data/site";

/**
 * The supplied brand lockup: the India mark with the "India on trip" wordmark.
 *
 * Two variants ship from the same artwork — `/logo.svg` carries the blue
 * wordmark for white surfaces, `/logo-dark.svg` the white-and-yellow wordmark
 * for the Deep Blue footer and utility bar. Both are vector, so they stay
 * crisp at any density; `next/image` serves `.svg` sources untouched.
 *
 * The intrinsic size below is the artwork's own aspect ratio (1.891:1). Height
 * is set in CSS and the width follows, so changing `height` is all it takes to
 * resize the lockup.
 *
 * Both heights ride on custom properties rather than a plain inline `height`,
 * because an inline style cannot be answered by a media query: the phone
 * height has to be a class to take effect. `heightSm` defaults to ~76% of the
 * desktop height, which keeps the header lockup inside the shorter phone nav
 * (`--nav-h`).
 */

const ART = {
  light: { src: "/logo.svg", width: 632, height: 334 },
  dark: { src: "/logo-dark.svg", width: 670, height: 354 },
} as const;

export default function Logo({
  tone = "light",
  showTagline = true,
  /** Rendered height of the lockup in pixels. */
  height = 54,
  /** Rendered height at <=640px. Defaults to ~76% of `height`. */
  heightSm,
  /** Preloads the artwork — set on the header lockup only. */
  priority = false,
  className,
}: {
  tone?: "light" | "dark";
  showTagline?: boolean;
  height?: number;
  heightSm?: number;
  priority?: boolean;
  className?: string;
}) {
  const dark = tone === "dark";
  const art = dark ? ART.dark : ART.light;

  // The wordmark is inside the artwork, so the image alt carries the brand
  // name and the link needs no aria-label of its own.
  return (
    <Link
      href="/"
      className={clsx("inline-flex flex-col items-start gap-1", className)}
    >
      <Image
        src={art.src}
        alt={site.name}
        width={art.width}
        height={art.height}
        priority={priority}
        style={
          {
            "--logo-h": `${height}px`,
            "--logo-h-sm": `${heightSm ?? Math.round(height * 0.76)}px`,
          } as React.CSSProperties
        }
        className="block h-[var(--logo-h)] w-auto max-b640:h-[var(--logo-h-sm)]"
      />
      {showTagline ? (
        <span
          className={clsx(
            "text-[11.5px] font-medium leading-none",
            dark ? "text-white/70" : "text-muted",
          )}
        >
          {site.tagline}
        </span>
      ) : null}
    </Link>
  );
}
