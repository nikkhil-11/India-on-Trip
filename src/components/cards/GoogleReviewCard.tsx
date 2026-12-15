"use client";

import { useId, useState } from "react";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import StarRating from "@/components/ui/StarRating";
import GoogleMark from "@/components/ui/GoogleMark";
import type { GoogleReview } from "@/data/reviews";

/**
 * One real Google Maps review.
 *
 * Nothing on this card is derived or inferred: the name, star count, date
 * string and body text are printed exactly as `data/reviews.ts` captured them
 * from the listing. The only transform is on the avatar URL, below.
 */

/**
 * Below this length a review always fits inside the 7-line clamp applied
 * below, so no "Read full review" toggle is rendered. The clamp itself is a
 * literal in the class string because Tailwind cannot read a runtime value.
 */
const CLAMP_THRESHOLD = 340;

/**
 * Google serves avatars at the size baked into the URL — the listing requests
 * 36px, which is soft in a 48px slot on a retina screen. Swapping just the
 * size token asks Google for the same photo at 96px; everything else about the
 * URL, including the asset id, is untouched.
 */
function retinaAvatar(url: string) {
  return url.replace(/=w\d+-h\d+/, "=w96-h96");
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

export default function GoogleReviewCard({
  review,
  className,
}: {
  review: GoogleReview;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  // Falls back to initials when Google's avatar URL has rotated or is blocked,
  // so a reviewer is never shown under somebody else's face.
  const [avatarFailed, setAvatarFailed] = useState(false);
  const bodyId = useId();

  const isLong = review.reviewText.length > CLAMP_THRESHOLD;
  const showAvatar = review.profileImage !== null && !avatarFailed;

  return (
    <figure
      className={clsx(
        // No `h-full` here on purpose. The rail is a flex row with the
        // default `align-items: stretch`, which already equalises every card
        // to the tallest one. Adding `height: 100%` against the rail's auto
        // height resolves to the card's own content height instead, which
        // cancels the stretch and leaves the row ragged.
        "card-lift flex flex-col rounded-panel border border-line bg-white p-6 shadow-card max-b640:p-5",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        {showAvatar ? (
          /* A plain <img>, not next/image, on purpose. next/image would pull
             each avatar through our own optimizer, which both re-hosts a
             reviewer's photo on our origin and bills an optimization for a
             48px thumbnail Google already serves well. Width and height are
             set so the card reserves the space and nothing shifts. */
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={retinaAvatar(review.profileImage!)}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setAvatarFailed(true)}
            className="h-12 w-12 shrink-0 rounded-full bg-tint object-cover"
          />
        ) : (
          <span
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-tint font-display text-[15px] font-extrabold text-primary"
            aria-hidden="true"
          >
            {initialsOf(review.reviewerName)}
          </span>
        )}

        <div className="min-w-0 flex-1">
          <figcaption className="truncate font-display text-[15.5px] font-extrabold text-deep">
            {review.reviewerName}
          </figcaption>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-muted">
            <span>{review.relativeDate}</span>
            {review.isLocalGuide ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-tint px-2 py-0.5 text-[11px] font-bold text-primary">
                <Icon name="award" size={11} strokeWidth={2.2} />
                Local Guide
              </span>
            ) : null}
          </p>
        </div>

        <GoogleMark size={20} className="mt-0.5 shrink-0" />
      </div>

      <StarRating value={review.rating} size={17} className="mt-4" />

      <blockquote
        id={bodyId}
        className={clsx(
          "mt-3 flex-1 whitespace-pre-line text-[14.5px] leading-[1.72] text-body",
          isLong && !expanded && "line-clamp-[7]",
        )}
      >
        {review.reviewText}
      </blockquote>

      {isLong ? (
        <button
          type="button"
          onClick={() => setExpanded((open) => !open)}
          aria-expanded={expanded}
          aria-controls={bodyId}
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 self-start text-[13.5px] font-bold text-primary transition-colors hover:text-deep"
        >
          {expanded ? "Show less" : "Read full review"}
          <Icon
            name="down"
            size={15}
            strokeWidth={2.2}
            className={clsx("transition-transform", expanded && "rotate-180")}
          />
        </button>
      ) : null}
    </figure>
  );
}
