import Icon from "@/components/ui/Icon";
import StarRating from "@/components/ui/StarRating";
import GoogleMark from "@/components/ui/GoogleMark";
import ReviewRail from "@/components/reviews/ReviewRail";
import { googleReviews, googleReviewsMeta } from "@/data/reviews";

/**
 * Every Google review for the listing, as a slider.
 *
 * A grid of 32 reviews would add several screens to the homepage; the rail
 * keeps the section one card tall and still reaches all of them. The slider
 * itself lives in `reviews/ReviewRail` and is shared with the trip pages.
 */
export default function GoogleReviews() {
  return (
    <section id="google-reviews" className="section-y bg-light">
      <div className="container-page">
        <ReviewRail
          reviews={googleReviews}
          label={`${googleReviewsMeta.totalReviewCount} reviews from Google, scroll horizontally to browse`}
          itemClassName="w-[86%] shrink-0 snap-start b640:w-[calc((100%-24px)/2)] b1024:w-[calc((100%-48px)/3)]"
          header={
            /* Summary figures are Google's own, read off the listing header —
               never averaged from the reviews below, so the site and the
               listing cannot drift apart. */
            <div className="min-w-0">
              <p className="t-eyebrow">Reviews From Google</p>
              <h2 className="t-h2 mt-2 max-b640:mt-1.5">
                What Our Travellers Say
              </h2>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 max-b640:mt-3.5">
                <div className="flex items-center gap-3">
                  <GoogleMark size={30} />
                  <span className="font-display text-[34px] font-extrabold leading-none text-deep">
                    {googleReviewsMeta.averageRating}
                  </span>
                </div>

                <div>
                  <StarRating
                    value={googleReviewsMeta.averageRating}
                    size={19}
                    label={`Rated ${googleReviewsMeta.averageRating} out of 5 on Google from ${googleReviewsMeta.totalReviewCount} reviews`}
                  />
                  <p className="mt-1 text-[13.5px] text-muted">
                    {googleReviewsMeta.totalReviewCount} Google reviews
                  </p>
                </div>
              </div>

              <a
                href={googleReviewsMeta.listingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-primary transition-colors hover:text-deep max-b640:mt-2"
              >
                Read All Reviews on Google
                <Icon name="arrow" size={17} strokeWidth={2.2} />
              </a>
            </div>
          }
        />

        {/* <p className="mt-5 text-[13px] leading-relaxed text-muted max-b640:mt-3.5 max-b640:text-[12px]">
          Reviews are shown as published on our Google Maps listing, with each reviewer&rsquo;s own
          wording, rating and profile photo. The {googleReviewsMeta.averageRating} average and{" "}
          {googleReviewsMeta.totalReviewCount} review count are Google&rsquo;s published figures,
          verified on {googleReviewsMeta.capturedOn}. Google is a trademark of Google LLC, which does
          not endorse this site.
        </p> */}
      </div>
    </section>
  );
}
