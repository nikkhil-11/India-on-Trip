/**
 * Google Maps reviews for the India on Trip business listing.
 *
 * SOURCE OF TRUTH — every field below was read directly off the public Google
 * Maps listing with a browser session on the capture date, not written by
 * hand and not paraphrased:
 *
 *   https://www.google.com/maps/place/India+on+Trip/@30.7284364,76.6953647,17z/data=!4m8!3m7!1s0x390fefafa0d3eecb:0x1939e8de11df9c7d!8m2!3d30.7284318!4d76.6979396!9m1!1b1!16s%2Fg%2F11z68g_d05
 *
 * Rules for anyone editing this file:
 *
 * 1. `text` is the reviewer's own wording, verbatim — including typos,
 *    emoji, Hinglish, stray punctuation and trailing ellipses. Do not
 *    "clean up" a review. Rewriting it would misrepresent a named person.
 * 2. `rating` is the star count Google reported in the review's own
 *    `aria-label`, never a value inferred from the text.
 * 3. `relativeDate` is the exact string Google displayed at capture time
 *    ("a week ago", "Edited 3 months ago"). It is deliberately NOT converted
 *    to an absolute date, because Google does not publish one — see
 *    `googleReviewsMeta.capturedOn` for when these strings were true.
 * 4. `profileImage` is the exact avatar URL Google served for that reviewer.
 *    It is hot-linked, not copied onto our origin, so Google keeps serving
 *    its own user content. `GoogleReviewCard` swaps only the `=w36-h36`
 *    size token for `=w96-h96` (Google's documented sizing parameter on the
 *    same asset) so the avatar is crisp on retina; if the URL ever rotates,
 *    the card falls back to the reviewer's initials rather than showing a
 *    stand-in face.
 * 5. Never add an entry that is not on the listing.
 * 6. `tripSlugs` is the one field here that is OURS, not Google's — see the
 *    note on it in the type below before changing it.
 */

export type GoogleReview = {
  /** Stable key for React and for deep links. Not Google's internal id. */
  id: string;
  /** Exact display name on Google Maps. */
  reviewerName: string;
  /** Exact avatar URL Google served for this reviewer, or null if absent. */
  profileImage: string | null;
  /** Star rating Google reported for this review, 1-5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Relative date string exactly as Google displayed it. */
  relativeDate: string;
  /** The reviewer's complete original text, verbatim. */
  reviewText: string;
  /** True when Google showed the "Local Guide" badge on the reviewer. */
  isLocalGuide: boolean;
  /** Reviewer's own contribution line, e.g. "4 reviews · 1 photo". */
  contributions: string | null;
  /** Publicly served URLs of photos this reviewer attached to the review. */
  photos: string[];
  /**
   * Trip pages this review is shown on. This is the only editorial field in
   * the file: Google does not say which package a reviewer booked, so the
   * mapping is read out of the reviewer's own words.
   *
   * Two rules keep it honest, because putting a review on a package page
   * implies the reviewer bought that package:
   *
   * a. Assign a slug only when the review names the format itself — "private
   *    Spiti trip", "spiti group trip", "4x4 self drive expedition",
   *    "Kerala holiday package". A review that is merely about Spiti, or that
   *    only praises the service, stays unassigned and appears on the homepage
   *    alone, where no package is implied.
   * b. Drop a review whose details contradict the page. The winter Spiti
   *    itineraries never reach Chandratal, because Kunzum Pass is shut in
   *    winter, so a review that describes Chandratal goes on the summer
   *    group trip only, never on a winter page.
   *
   * An empty array is normal and means "homepage only".
   */
  tripSlugs: string[];
  source: "Google Maps";
};

/**
 * Listing-level figures, read off the summary header — NOT computed from the
 * reviews below. Google's published average is the only figure we may show as
 * the business rating.
 *
 * At capture the header read "4.9 / 32 reviews" and the histogram read
 * 5★ 29, 4★ 3, 3★ 0, 2★ 0, 1★ 0 — which reconciles exactly with the 32
 * individual ratings stored in `googleReviews`.
 */
export const googleReviewsMeta = {
  businessName: "India on Trip",
  /** Google's published average. Displayed as-is. */
  averageRating: 4.9,
  /** Google's published total. Displayed as-is. */
  totalReviewCount: 32,
  /** Date this snapshot was verified against the live listing (IST). */
  capturedOn: "2026-12-15",
  /** Opens the listing's review pane. */
  listingUrl:
    "https://www.google.com/maps/place/India+on+Trip/@30.7284364,76.6953647,17z/data=!4m8!3m7!1s0x390fefafa0d3eecb:0x1939e8de11df9c7d!8m2!3d30.7284318!4d76.6979396!9m1!1b1!16s%2Fg%2F11z68g_d05",
} as const;

/** Star histogram as published on the listing, highest first. */
export const googleRatingBreakdown = [
  { stars: 5, count: 29 },
  { stars: 4, count: 3 },
  { stars: 3, count: 0 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
] as const;

/**
 * All 32 reviews on the listing, in the order Google's default
 * "Most relevant" sort returned them.
 */
export const googleReviews: GoogleReview[] = [
  {
    id: "gr-02-rk-rajpoot",
    reviewerName: "Rk Rajpoot",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjV3omqfmZqON3ubD-PNi7zl7j5XnmcYxSkyKDOjHL0uLj4Ns9Lz=w36-h36-p-rp-mo-ba12-br100",
    rating: 5,
    relativeDate: "Edited 3 months ago",
    reviewText:
      "My name is Rakesh, I booked a 5 Nights 6 Days Shimla-Manali tour with Indian On Trip, and it was a wonderful experience from start to finish.\nThe entire trip was well-organized, and all arrangements were made smoothly. The hotels provided were clean, comfortable, and offered excellent hospitality. The hotel staff was polite and always ready to help, making our stay very pleasant.\nA special thanks to our driver, who was professional, friendly, and highly experienced. He drove safely throughout the journey and guided us well during sightseeing, making the trip even more enjoyable.\nThe team was responsive and supportive throughout the tour, ensuring that everything went according to plan. I highly recommend Indian On Trip  to anyone planning a trip to Himachal Pradesh.\nThank you for giving us such beautiful memories. Looking forward to traveling with you again!",
    isLocalGuide: true,
    contributions: "Local Guide · 20 reviews · 40 photos",
    photos: [
      "https://lh3.googleusercontent.com/grass-cs/AL4_8WgTcEzRgiygDZP5ERMG_KOt87R_zD1Y_jg1v0ceHuJmBJmLlcplK3fBnljfin3UDlA5BrWUVOKSggVurw-AjPatzxAi_mw9w5KtD0trTJXqhcgS4rSjQQjr5yqhSf9ldljv2TvgVEXc_5-1=w300-h450-p-k-no",
      "https://lh3.googleusercontent.com/grass-cs/AL4_8WhgHzzZGY776iJia6u_b1JXEzvqzIblKdkwKveGm_9jwHVu896kv5fxVmq4iwKDDk-qtiT0MXZFKVeFNe-O-hxu01s3hgSH9hOe6jom-dhF2MdR-BJ00MtZMvKvntIxR-X63alQ0fkAReY=w300-h225-p-k-no",
      "https://lh3.googleusercontent.com/grass-cs/AL4_8WhaFqm4YeMGGgtvxt0CgavRJYTS75arpRzZVnSikJIj4N8TvUkonkJz6Kkjz7eZSmOJtIZzr14QEjsg_KzrJkdMiA1zqdkxQmj14pOunq0OKHhsKVqV5HdBpJHcj-AXOmK-3kxSD2OK-fo=w300-h225-p-k-no",
    ],
    /** Names the format outright: "a 5 Nights 6 Days Shimla-Manali tour", the package's own route and length. */
    tripSlugs: ["shimla-manali-honeymoon-package"],
    source: "Google Maps",
  },
  {
    id: "gr-03-saksham-pratap-singh",
    reviewerName: "Saksham Pratap Singh",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjXzy3oBiVR2AUKHoKvEroE1NPSz3HvUOQoO1LR5DMINUeyUU7UM=w36-h36-p-rp-mo-ba12-br100",
    rating: 5,
    relativeDate: "a week ago",
    reviewText:
      "Coming all the way from Mumbai, I wanted to experience Himachal with a group rather than travelling alone. This trip was a lovely experience. The mountains, weather, local food and especially Sissu were amazing. Met people from different cities and made some good friends. Ajay bhai was very friendly and helpful throughout the trip. Will surely recommend India On Trip to my friends.",
    isLocalGuide: true,
    contributions: "Local Guide · 16 reviews · 10 photos",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-04-sadashiv-yadav",
    reviewerName: "Sadashiv Yadav",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocKx4Zg5Y6q3Phkjy2S2pZyh_cg_dap4rlmPbLot-SYB0TdK9wc=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "a week ago",
    reviewText:
      "Travelling from Jaipur with a group of strangers was a new experience for me. Everything went quite smoothly and the group was fun. Lucky bhai handled the driving nicely and Ajay bhai kept everyone entertained. Kasol was lovely and the bonfire night was memorable. Good memories with India Ontrip! Love this experience….",
    isLocalGuide: false,
    contributions: "4 reviews",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-05-amit-kumar",
    reviewerName: "Amit Kumar",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjUmXaeEf7IyPwTjN-4CFw7PntGxHMimTDmnOw2MZWXgiaGOSJG0ag=w36-h36-p-rp-mo-ba12-br100",
    rating: 5,
    relativeDate: "a week ago",
    reviewText:
      "We were 3 friends joining this trip from Delhi and honestly had a great weekend. The entire journey was full of fun, especially Sissu and Solang Valley. The evening DJ and bonfire were something different. Lucky bhai drove really well on those mountain roads. Overall a nice experience with India On Trip.",
    isLocalGuide: true,
    contributions: "Local Guide · 73 reviews · 5 photos",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-06-mayank-bisht",
    reviewerName: "Mayank Bisht",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjX5uYCVFjY2cj7ZYNT-KebzPHMi3Mp51OjiBPsPvULwGOCQ7Wo=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "2 weeks ago",
    reviewText:
      "We were 4 friends travelling together and had an amazing time in Spiti. The mountain roads, beautiful villages and stunning landscapes made the entire journey special. Our favourite part was visiting Chicham Bridge and spending time around Kaza. The trip was well coordinated and we enjoyed every moment. Definitely recommend India On Trip for a Himalayan adventure.",
    isLocalGuide: false,
    contributions: "5 reviews · 1 photo",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-07-kamini-kk",
    reviewerName: "Kamini Kk",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocKFbQAAx7-1ZY6ziJQ5t705yFEQ6c32Xue965zJ07BT2leXmghg=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "a week ago",
    reviewText:
      "Honestly was little confused before booking as I was travelling alone. But the group was really nice and everyone was welcoming. Ajay bhai managed everything nicely and made sure everyone was enjoying. Had a great time in Manali and Sissu. Thank you India On Trip!",
    isLocalGuide: false,
    contributions: "1 review",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-08-ritik-joshi",
    reviewerName: "Ritik joshi",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocKrCqqusp9B7zlr0Ej3pqlr7FP8hv5uSvlU4X3UGCYU8z0YYQ=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "a month ago",
    reviewText:
      "Just came back from Spiti valley trip with Indiaontrip and bhai kya experience tha.. stay in Kaza was really nice and the local sightseeing was well planned. Hikkim, Key Monastery and Chicham Bridge were amazing, but the best part was scenic route..raste mein views hi khatam nahi ho rahe the everything was managed properly and the team was helpful throughout. Definitely recommend IndiaOnTrip for a memorable Spiti trip!",
    isLocalGuide: false,
    contributions: "3 reviews",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-09-ram-patial",
    reviewerName: "Ram Patial",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjXgC8ur7hu9RS8Zuv26UHTvGdiGce1fCS7wBjJLDgO0Gwg8YCClyg=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "2 months ago",
    reviewText:
      "We went as a family for the 4x4 Spiti expedition. Initially little worried about the roads but the driver was experienced and we felt safe throughout. The scenery was unbelievable, specially Key monastery and Chicham bridge. Hotels/homestays were also good. Kids enjoyed the snow a lot 😄. Some long driving days but thats Spiti! Overall very happy with the experience and planning by Indiaontrip",
    isLocalGuide: false,
    contributions: "4 reviews",
    photos: [],
    tripSlugs: ["winter-spiti-valley-self-drive-expedition"],
    source: "Google Maps",
  },
  {
    id: "gr-01-amit-kumar",
    reviewerName: "Amit Kumar",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocLsBQBnJggV7lNdfRS1wFcbNIoXvO1M-0GH4x621hB4biuL4g=w36-h36-p-rp-mo-br100",
    rating: 4,
    relativeDate: "2 weeks ago",
    reviewText:
      "My first solo group trip and honestly it was a wonderful experience. Initially I was a little nervous but the group was very welcoming. Loved exploring Kaza, Langza and Hikkim. The star gazing night was something I will never forget. Thank you India On Trip for the lovely memories.",
    isLocalGuide: false,
    contributions: "1 review · 1 photo",
    photos: [
      "https://lh3.googleusercontent.com/grass-cs/AL4_8WhvKSE1Mo-LilcSe_cRGC5p8avcPqdo1ZjUyqwGiRW76U0iYfpmPhfOaV3QrWvs8sRlTdazgGL1_aPUlXa2PARDya_rGjlNcHWgI8HQ8mKgN-aDW2g3MmXohnm3khcSguHYRJmwk6m2XriA=w600-h450-p-k-no",
    ],
    tripSlugs: ["winter-spiti-valley-group-trip", "summer-spiti-valley-group-trip"],
    source: "Google Maps",
  },
  {
    id: "gr-10-gaurav-yadav",
    reviewerName: "Gaurav Yadav",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjU6jQ5RXbSo5trrbFs2KUdhMP_TBAH-7V2Hhwjg37PCpzrGWZGg=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "a month ago",
    reviewText:
      "We booked a private Spiti package as a couple and really enjoyed the experience. The trip was planned at a comfortable pace and we got enough time to enjoy the views instead of rushing from one place to another. Kaza homestay was nice and Chandrataal was beautiful. The team was polite and helped us with the arrangements. A good option for couples looking for a mountain holiday with adventure and peaceful moments.",
    isLocalGuide: false,
    contributions: "2 reviews",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-11-prince",
    reviewerName: "Prince",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocJgqrFgdMOhFStbL8VXm1Jr62qKZJGSJW8wbJgLBJcb9AlGPw=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "3 weeks ago",
    reviewText:
      "Our spiti group trip with india on trip was a nice experience. The best part was exploring local villages and seeing how peaceful life is in the mountains. Key Monastery and Chicham Bridge were amazing, and the Kaza stay gave us a chance to enjoy the local atmosphere. Transport, meals and stays were part of the package which made planning easy. The team was helpful and the itinerary covered the main highlights without feeling too rushed.",
    isLocalGuide: false,
    contributions: "2 reviews",
    photos: [],
    tripSlugs: ["winter-spiti-valley-group-trip"],
    source: "Google Maps",
  },
  {
    id: "gr-12-anni-boy",
    reviewerName: "Anni Boy",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjXHgndrRKqs_0uzThVSTIsYXCpcd2QOCyPK40byEfgzmNJ0cMU=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "a month ago",
    reviewText:
      "We wanted a private Spiti trip with family and Indiaontrip helped us plan it according to our dates. The homestays in Kaza were comfortable and the sightseeing was properly managed. The team was polite and responsive whenever we needed any help. We enjoyed the mountain views, local food and peaceful village experience. Good option for families who want a well organised Spiti Valley package without managing everything themselves.",
    isLocalGuide: false,
    contributions: "1 review",
    photos: [],
    tripSlugs: ["winter-spiti-valley-private-trip"],
    source: "Google Maps",
  },
  {
    id: "gr-13-simar-singh",
    reviewerName: "Simar Singh",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocJbxcPfyz_E_lzIYsec07Pz_CXZXvCwkXnLj-05UeRZS1v97A=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "a month ago",
    reviewText:
      "Booked Kerala holiday package through IndiaOnTrip for our family. The hotels, transport and sightseeing were arranged nicely and the itinerary covered the places we wanted to visit. Munnar was beautiful and the backwater experience was very relaxing. The team was helpful whenever we had questions. It was good to have most arrangements sorted before reaching Kerala, especially while travelling with family. Overall a pleasant trip.",
    isLocalGuide: false,
    contributions: "2 reviews",
    photos: [],
    tripSlugs: ["explore-kerala-with-houseboat"],
    source: "Google Maps",
  },
  {
    id: "gr-14-aditya-choudhary",
    reviewerName: "Aditya Choudhary",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocJ_POmCkY6cx0uzVNZMN7MFN_IOFx21WvXfYmMfrUgdthZgvw=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "a month ago",
    reviewText:
      "Spiti with friends was full adventure and IndiaOnTrip helped us make it happen. The itinerary included Kaza, Key Monastery, Hikkim and other beautiful locations. Stays were good and the transport arrangements made travelling easier. The mountain views were unreal and we clicked too many photos everywhere 😂. A few long driving days but that is part of a Spiti road trip. Great memories from this one.",
    isLocalGuide: false,
    contributions: "1 review",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-15-saurav-kumar",
    reviewerName: "Saurav Kumar",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjUNmhtS4uRKM7eSTty5kZ3yZRK3yvqYrLq5NHLX2j_QExxKP_XC=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "4 weeks ago",
    reviewText:
      "Had a good Kerala trip with India on trip. From hotel bookings to transport and sightseeing, the arrangements were handled properly. We enjoyed the greenery, scenic drives and local food, especially around Munnar. The itinerary was shared in advance so we knew what to expect each day. Team was polite and available when we needed assistance. Overall a comfortable holiday and a useful option for anyone planning a Kerala family trip.",
    isLocalGuide: false,
    contributions: "2 reviews",
    photos: [],
    tripSlugs: ["explore-kerala-with-houseboat"],
    source: "Google Maps",
  },
  {
    id: "gr-16-amarjeet-kumar",
    reviewerName: "Amarjeet Kumar",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocLyLK6eOuqXD1jW3kFNd5Y35XEM68-70YYBnuUZamXgimTPNTM=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "a month ago",
    reviewText:
      "The Spiti 4x4 self drive expedition was the highlight of our year. Driving through those mountain roads and exploring remote villages was a different level of adventure. The team explained the route and trip arrangements properly before we started. The convoy experience made it even more fun. If you enjoy road trips and want to explore Spiti beyond normal sightseeing, this package is worth checking out.",
    isLocalGuide: false,
    contributions: "2 reviews",
    photos: [],
    tripSlugs: ["winter-spiti-valley-self-drive-expedition"],
    source: "Google Maps",
  },
  {
    id: "gr-17-mahesh-jack",
    reviewerName: "Mahesh Jack",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjUNGrtDjtrYC5vkOJdygxKP-WvXyjiaSfrgy1FSXxBqIuZH0njJ=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "2 weeks ago",
    reviewText:
      "Came from Delhi solo but returned with so many new friends 😂 Sissu was beautiful and bonfire night was crazy fun. Will definitely travel again with Indiaontrip! …",
    isLocalGuide: false,
    contributions: "4 reviews · 1 photo",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-18-sunny-kumar",
    reviewerName: "sunny kumar",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocKV0FP8AEb9VTjiEuQaiLSpuB86S4rT_qlTnNETfws7DLloPQ=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "6 months ago",
    reviewText:
      "Amazing experience with India on Trip! They provided everything exactly as promised for our destination. From the beginning of our journey until the very end, their team guided us exceptionally well and ensured that everything went smoothly.\n\nWe truly appreciate all the effort, support, and excellent service provided throughout our trip. Thank you for making our travel experience memorable and hassle-free. Highly recommended!",
    isLocalGuide: false,
    contributions: "2 reviews",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-19-sagar",
    reviewerName: "Sagar",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjXXLje4h_Xm9bXEZQOFD-igbdeUSB0vGF3mjLsEyEpSbkGSnmI=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "5 months ago",
    reviewText:
      "Recently travelled to Kerala with my family through India on Trip. The whole experience was very comfortable and well organised. The itinerary had a good balance of sightseeing and relaxation, so even parents enjoyed without getting tired. Munnar stay and Alleppey houseboat were the highlights for us. Food and stays were decent throughout the trip.\nBig thanks to Suraj and Dhiraj for coordinating everything properly and making the trip memorable.",
    isLocalGuide: false,
    contributions: "1 review",
    photos: [],
    tripSlugs: ["explore-kerala-with-houseboat"],
    source: "Google Maps",
  },
  {
    id: "gr-20-vicky-joshi",
    reviewerName: "vicky joshi",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjVleNjIc3E_HqoqfbiU7MALImZwGswXqvdZQkfK7fjynIbrF68=w36-h36-p-rp-mo-ba12-br100",
    rating: 5,
    relativeDate: "5 months ago",
    reviewText:
      "Spiti was on my bucket list for years and Indiaontrip made it happen perfectly. The highlight for me was star gazing at Chandrataal. Never seen such a sky in my life. Kaza homestay was cozy, food was delicious and local experience was authentic. Rakesh bhai is a gem of a person. Felt like travelling with an old friend. No doubt they are onw of the best option for Spiti group trip.Thank you Suraj and team.",
    isLocalGuide: true,
    contributions: "Local Guide · 14 reviews · 1 photo",
    photos: [],
    tripSlugs: ["summer-spiti-valley-group-trip"],
    source: "Google Maps",
  },
  {
    id: "gr-21-sumit-kumar",
    reviewerName: "Sumit Kumar",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjWFN1zn58TU78Xj139TYX1Zo71bcfrKJkGZXZrRlwF-oUA0Z1oW=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "5 months ago",
    reviewText:
      "Just returned from an incredible Spiti Valley group trip with India On Trip. The scenic drives, beautiful landscapes, and friendly group made it a memorable experience. Our captain managed everything smoothly and ensured everyone felt included. The driver handled the challenging roads with confidence and professionalism. Definitely one of my favorite trips so far.",
    isLocalGuide: false,
    contributions: "6 reviews",
    photos: [],
    tripSlugs: ["winter-spiti-valley-group-trip", "summer-spiti-valley-group-trip"],
    source: "Google Maps",
  },
  {
    id: "gr-22-abhishek-verma",
    reviewerName: "Abhishek Verma",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjV0eyJ5BO9nHcayt5xKgjDCJlX7M7-tYA3Pk5Twq7VLnReJgsyP=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "6 months ago",
    reviewText:
      'My trip was amazing! Everything went so smoothly, from the travel to the stay. I got to explore some really cool local spots, meet wonderful people, and just soak in the culture. It was definitely a trip to remember, and I’m already missing it."',
    isLocalGuide: false,
    contributions: "1 review",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-23-manoj-kumar",
    reviewerName: "Manoj Kumar",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjXIqk05QOas8CWxAj_OYcr8295vAHi6GVd4cV-NN36lIQOMppT3=w36-h36-p-rp-mo-ba12-br100",
    rating: 5,
    relativeDate: "7 months ago",
    reviewText:
      "I booked a private Spiti trip with Indiaontrip and overall experience was really smooth. Suraj was very helpful from the beginning, explained everything clearly and didn’t oversell anything. During the trip, Dhiraj (trip coordinator) was always available on call. The itinerary was well planned, no rush at all. Driver was experienced and polite. Hotels were clean and at good locations. If someone is looking for a hassle-free Spiti trip, this is a best option. thank you",
    isLocalGuide: true,
    contributions: "Local Guide · 2 reviews",
    photos: [],
    tripSlugs: ["winter-spiti-valley-private-trip"],
    source: "Google Maps",
  },
  {
    id: "gr-24-harsha-sharma",
    reviewerName: "Harsha Sharma",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjWExJCtIV9YoYyfz09v0k-jLKFY4gxFXNBPgNcnbfz4ETIhi2_w=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "6 months ago",
    reviewText:
      "The service was absolutely outstanding from start to finish. Our agent was incredibly attentive, tailoring a seamless itinerary that perfectly matched our pace and budget. Knowing we had a 24/7 support line took all the stress out of our vacation, allowing us to just relax and enjoy.",
    isLocalGuide: false,
    contributions: "2 reviews",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-25-pallavi-thakur",
    reviewerName: "Pallavi THakur",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjWOohgFBcPvoyk3CE4ttGfxuT5J68UqGGZcHZuKe4UHLuKEiOi-=w36-h36-p-rp-mo-ba12-br100",
    rating: 5,
    relativeDate: "6 months ago",
    reviewText:
      "Thanks india on trip for my budget friendly travel. You make my trip affordable and easy.",
    isLocalGuide: true,
    contributions: "Local Guide · 7 reviews",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-26-shalu-dutta",
    reviewerName: "Shalu Dutta",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjWaCXI_NgRkI0CNY4DZwdrwFIZuboZMnXsMu8SlWw5C3yWIDpo=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "5 months ago",
    reviewText: "It was a good experience. We had so much fun.",
    isLocalGuide: false,
    contributions: "2 reviews",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-27-vinod-veehu",
    reviewerName: "vinod veehu",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjXh3FTCQriUtI39QnR0MjomMgM9-qN2BgmxUj32evQY0vDnfLI=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "a week ago",
    reviewText: "Excellent travelling experience",
    isLocalGuide: false,
    contributions: "2 reviews",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-28-pankaj-sharma",
    reviewerName: "Pankaj Sharma",
    profileImage:
      "https://lh3.googleusercontent.com/a/ACg8ocJrd1cV_V0fx6pGaTBUZ1AZzsvTR1Dx-0Jpk-PeQ_ZyTkJXFQ=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "5 months ago",
    reviewText: "it was good experience with indiaontrip",
    isLocalGuide: false,
    contributions: "1 review",
    photos: [],
    tripSlugs: [],
    source: "Google Maps",
  },
  {
    id: "gr-29-nitish-bhardwaj",
    reviewerName: "Nitish Bhardwaj",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjXsNISSWfi8lLggRz2msJS3YSRzxcayq16tf3YRFDg4xPmVrPCE=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "4 hours ago",
    reviewText:
      "We booked a private Spiti trip with Indiaontrip for our family. The entire journey was beautiful and arrangements were quite good. Our driver was very helpful and the team kept checking on us during the trip....We especially enjoyed the hotel and homestay experience and local food also. A wonderful family vacation with lots of memories.",
    isLocalGuide: false,
    contributions: null,
    photos: [],
    tripSlugs: ["winter-spiti-valley-private-trip"],
    source: "Google Maps",
  },
  {
    id: "gr-31-rahul-singh",
    reviewerName: "Rahul singh",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjUVGqfzC_9bppj9cPlSjoJtHyNZ7fXhbp7kRCNG9TRw1nZq8VQ=w36-h36-p-rp-mo-br100",
    rating: 4,
    relativeDate: "5 days ago",
    reviewText:
      "We booked a private Spiti tour with Indiaontrip for our family and had a really amazing experience. The team understood our requirements and planned the itinerary accordingly. Hotels, transportation and food arrangements were very good considering it is remote location and travelling with family became comfortable because of the proper coordination. our driver bhiya was very nice coopertaive and the local hospitality and beautiful mountain views made this vacation even more special. thank you indiaontrip",
    isLocalGuide: false,
    contributions: "2 reviews · 1 photo",
    photos: [
      "https://lh3.googleusercontent.com/grass-cs/AABkmLfJuGEPxbD7DV4qUJZiCrXg7XGpqzSHP9X9glWQNlBEXoMjOpKweAlkPl1Nr98UO6GzqKAfnAf9WILXJ-kItVS6hNqG7fYXBYpiPjqoALao_nFug_Q-8PWPrxPm7iM77F3eEKtkEOaWmC_n=w600-h450-p-k-no",
    ],
    tripSlugs: ["winter-spiti-valley-private-trip"],
    source: "Google Maps",
  },
  {
    id: "gr-30-sonu",
    reviewerName: "Sonu",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjXCr5ymBNyo76kD6WdEglTXpV7wxD90WrTFNwPQiZmDBNpncZ-X=w36-h36-p-rp-mo-br100",
    rating: 5,
    relativeDate: "3 days ago",
    reviewText:
      "We booked our Himachal honeymoon package through India ontrip and everything turned out really well. The hotel stays were lovely, all the sightseeing locations were beautiful, and the cab was comfortable...we especially enjoyed spending peaceful time in the mountains. our drive cum captain bhiya was helpful whenever we needed assistance. A very nice experience for our first holiday together. surely recommend to everyone",
    isLocalGuide: false,
    contributions: "3 reviews",
    photos: [],
    /** Names the format outright: "our Himachal honeymoon package". */
    tripSlugs: ["shimla-manali-honeymoon-package"],
    source: "Google Maps",
  },
  {
    id: "gr-32-vishal-mishra",
    reviewerName: "Vishal Mishra",
    profileImage:
      "https://lh3.googleusercontent.com/a-/ALV-UjXgaU0XBXPyKQtRAzh_l8DFZWe9AzlqT00G7wFtaN_FH8tCaUI3=w36-h36-p-rp-mo-br100",
    rating: 4,
    relativeDate: "6 days ago",
    reviewText:
      "Just completed my winter Spiti trip with Indiaontrip and it was honestly an amazing experience. The snow covered mountains, frozen landscapes and beautiful villages were something else. The group was also very friendly and we made some good friends during the journey. Everything was well coordinated and we enjoyed every moment. Definitely coming back for another trip.",
    isLocalGuide: false,
    contributions: "1 review · 1 photo",
    photos: [],
    tripSlugs: ["winter-spiti-valley-group-trip"],
    source: "Google Maps",
  },
];

/**
 * The reviews shown on one trip page, in listing order. Returns an empty
 * array for a trip nobody has named in a review yet, which the section
 * handles by rendering nothing at all rather than an empty heading.
 */
export function reviewsForTrip(slug: string): GoogleReview[] {
  return googleReviews.filter((review) => review.tripSlugs.includes(slug));
}
