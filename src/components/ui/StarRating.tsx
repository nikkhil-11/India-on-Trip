import clsx from "clsx";

/**
 * Filled star row for Google review ratings.
 *
 * The site's `ui/Icon` set is drawn as outlines (`fill="none"`), which reads as
 * an "unrated" star, so a rating needs its own filled mark. The path below is
 * the same geometry as `icons.star` in `ui/Icon.tsx` — only the paint differs —
 * so a rating row sits in the same visual family as every other icon.
 *
 * `value` may be fractional: Google publishes the business average to one
 * decimal (4.9), and the partial star is drawn with a gradient stop rather
 * than being rounded, so the graphic never overstates the score.
 */
const STAR_PATH = "M12 3.2l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.8l6.2-.9z";

export type StarRatingProps = {
  /** Rating to draw, 0-5. Fractions are rendered as a partially filled star. */
  value: number;
  /** Rendered size of a single star, in px. */
  size?: number;
  /**
   * Accessible label. Pass `null` only when an adjacent element already states
   * the rating in text, so screen readers do not hear it twice.
   */
  label?: string | null;
  className?: string;
};

export default function StarRating({ value, size = 16, label, className }: StarRatingProps) {
  const clamped = Math.max(0, Math.min(5, value));
  // One gradient per instance: ids must not collide when several rows render.
  const gradientId = `star-fill-${clamped.toFixed(2).replace(".", "-")}-${size}`;

  const accessibleLabel =
    label === undefined ? `Rated ${clamped} out of 5 stars` : label;

  return (
    <span
      className={clsx("inline-flex items-center gap-0.5 text-[#F5A623]", className)}
      role={accessibleLabel ? "img" : undefined}
      aria-label={accessibleLabel ?? undefined}
      aria-hidden={accessibleLabel ? undefined : true}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const fraction = Math.max(0, Math.min(1, clamped - index));

        return (
          <svg
            key={index}
            viewBox="0 0 24 24"
            width={size}
            height={size}
            className="shrink-0"
            focusable="false"
            aria-hidden="true"
          >
            {fraction > 0 && fraction < 1 ? (
              <defs>
                <linearGradient id={`${gradientId}-${index}`} x1="0" x2="1" y1="0" y2="0">
                  <stop offset={fraction} stopColor="currentColor" />
                  <stop offset={fraction} stopColor="#DCE3ED" />
                </linearGradient>
              </defs>
            ) : null}
            <path
              d={STAR_PATH}
              fill={
                fraction >= 1
                  ? "currentColor"
                  : fraction <= 0
                    ? "#DCE3ED"
                    : `url(#${gradientId}-${index})`
              }
            />
          </svg>
        );
      })}
    </span>
  );
}
