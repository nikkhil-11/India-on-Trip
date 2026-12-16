import type { BlogCategory, BlogPost } from "@/types/blog";
import type { ProseBlock } from "@/types/prose";

/**
 * The blog.
 *
 * Written to the same rule as the trip data and the About page: nothing here is
 * invented. Every figure, distance, altitude, inclusion and account detail in
 * these articles is read off something the site already publishes — the three
 * Spiti trip files, the Kerala file, `data/payments.ts` and `data/about.ts` —
 * and each article links back to its source at the foot, so a reader who wants
 * the authoritative version goes to the itinerary rather than trusting a
 * paraphrase of it. Where the source documents are silent, the article says so
 * instead of filling the gap.
 *
 * No article carries a publication date. These were written from the trip data
 * rather than published on a known day, and a fabricated date on a travel
 * article is the kind of small lie that makes a reader doubt the itinerary too.
 * `date` is optional throughout: set a real ISO date on a post and its card and
 * byline start showing it, with no other change needed.
 *
 * Reading time is derived below from the real word count, not estimated.
 */

export const blogPage = {
  eyebrow: "Our blogs",
  title: "Notes from the road",
  lede:
    "Practical writing about the trips we actually run — what to pack for a frozen Spiti, how altitude is planned into a nine-day itinerary, and how to tell a real payment request from a fraudulent one.",
  metaTitle: "Our Blogs — Himalayan travel guides & trip notes",
  metaDescription:
    "Practical guides to travelling Spiti Valley in winter and Kerala year-round, written from the itineraries IndiaOnTrip runs: packing, altitude, trip formats and payment safety.",
} as const;

/**
 * Declared rather than inferred from the posts, so the filter row keeps a
 * deliberate order — the two a traveller needs before they book first, then the
 * ones they read while choosing.
 */
export const blogCategories: BlogCategory[] = [
  {
    id: "before-you-go",
    label: "Before You Go",
    blurb: "Packing, altitude and the practical preparation a high-altitude winter trip asks for.",
    icon: "bag",
  },
  {
    id: "choosing-a-trip",
    label: "Choosing a Trip",
    blurb: "How our trip formats differ, and which one suits how you want to travel.",
    icon: "compass",
  },
  {
    id: "destination-guides",
    label: "Destination Guides",
    blurb: "What a route actually covers, day by day, from the published itinerary.",
    icon: "pin",
  },
  {
    id: "booking-and-payments",
    label: "Booking & Payments",
    blurb: "How a booking is confirmed, how to pay, and how to spot a request that is not from us.",
    icon: "cash",
  },
];

/* -------------------------------------------------------------------------- */

type BlogPostInput = Omit<BlogPost, "readMinutes">;

const posts: BlogPostInput[] = [
  /* ------------------------------------------------------------------------ */
  {
    slug: "what-to-pack-for-winter-spiti",
    title: "What to pack for a winter Spiti trip",
    heading: "What to pack for a winter Spiti trip",
    excerpt:
      "The packing list we give every winter Spiti group, grouped the way you will actually pack it — clothing, footwear, documents and medicines — with the reasons behind the items people leave out.",
    categoryId: "before-you-go",
    image: "/images/blog/what-to-pack-for-winter-spiti.webp",
    imageAlt: "Trekking backpacks and boots set down on the rocks beside a trail",
    metaDescription:
      "The full winter Spiti packing list from IndiaOnTrip's group itinerary: thermals, sub-zero jacket, grip footwear, documents, cash and medicines — plus why each one matters at 11,980 ft.",
    intro: [
      "Spiti in winter is not a cold-weather trip with a few extra layers. The group itinerary climbs from the Sutlej valley to Kaza at about 11,980 ft, with the Hikkim, Komic and Langza villages higher still, and nights fall well below freezing. What you carry decides whether the cold is a backdrop or the whole trip.",
      "This is the list we send every winter group, in the four groups it is organised into on the trip page. Nothing exotic — the items people regret are almost always ordinary ones they assumed would be provided.",
    ],
    sections: [
      {
        id: "clothing",
        title: "Clothing",
        blocks: [
          {
            kind: "list",
            intro:
              "Layers do the work, not one heavy coat. A sub-zero shell over thermals and a warm mid-layer handles a far wider range than any single garment, and you will be moving between a heated vehicle and an unheated monastery courtyard all day.",
            items: [
              "Thermal wear — two sets, so one is always dry",
              "A warm jacket rated for sub-zero temperatures",
              "Winter t-shirts and warm mid-layers",
              "A woollen cap",
              "Warm gloves",
              "Warm socks, several pairs",
            ],
          },
          {
            kind: "note",
            tone: "info",
            text:
              "Two sets of thermals is the item people cut and regret. Washing does not dry at these temperatures and humidity, so a second set is not a luxury — it is the only way to have dry base layers on day five.",
          },
        ],
      },
      {
        id: "footwear-and-bags",
        title: "Footwear and bags",
        blocks: [
          {
            kind: "list",
            intro:
              "Grip matters more than warmth here. Much of what you walk on is compacted snow and ice around stays, monasteries and viewpoints, on short walks rather than treks.",
            items: [
              "Sports or trekking shoes with good grip",
              "A spare pair of warm socks, kept separate from the rest",
              "A backpack for the day's things",
              "A towel",
            ],
          },
          {
            kind: "text",
            text:
              "A towel is on the list because not every stay on a winter route supplies one, and the ones that do may supply it damp. It is a small thing that is genuinely unpleasant to be without.",
          },
        ],
      },
      {
        id: "documents-and-essentials",
        title: "Documents and essentials",
        blocks: [
          {
            kind: "list",
            intro:
              "Inner Line Permits are included on the group trip and arranged by us, but they are arranged against your ID — so the ID itself is the one thing that cannot be sorted out later. Sunglasses are on this list rather than under luxuries because several days are spent above 10,000 ft on snow, which reflects a great deal of light.",
            items: [
              "ID card — Aadhaar, driving licence or passport",
              "Cash, because ATMs are limited",
              "A power bank and charger",
              "Sunglasses",
              "A water bottle",
              "A camera",
              "Eatables for the road",
            ],
          },
          { kind: "subheading", text: "Why cash, in 2027" },
          {
            kind: "text",
            text:
              "ATMs thin out past Reckong Peo and network coverage is intermittent for long stretches, which takes UPI with it. Carry enough cash for meals not covered by the itinerary, tips and anything you buy in the villages. Lunch on the highway is specifically not included on the group trip, so that is cash spent most days.",
          },
          {
            kind: "note",
            tone: "confirm",
            text:
              "[How much cash to carry — confirm.] We have not published a figure because it depends on what you buy rather than what the trip costs, and a number on this page would be read as a recommendation. Ask us on WhatsApp and we will give you what recent groups actually spent.",
          },
        ],
      },
      {
        id: "medicines-and-toiletries",
        title: "Medicines and toiletries",
        blocks: [
          {
            kind: "list",
            items: [
              "Personal prescription medicines, in sufficient quantity for the whole trip",
              "A basic first-aid kit",
              "Altitude medication — only on a doctor's advice",
              "Sunscreen and lip balm",
              "Sanitiser",
              "Moisturiser and cold cream",
            ],
          },
          {
            kind: "note",
            tone: "warn",
            text:
              "Altitude medication appears on this list with a condition attached, and the condition is the important half. Do not self-prescribe it. If you have a heart, lung or blood-pressure condition, are pregnant, or take regular medication, speak to your doctor before booking — not before packing.",
          },
          {
            kind: "text",
            text:
              "Every group departure carries safety equipment — first aid, a medical kit and oxygen cylinders — and travels with an experienced guide. That covers an emergency. It does not cover your own prescription, which no vehicle kit will have.",
          },
        ],
      },
      {
        id: "what-is-already-covered",
        title: "What you do not need to carry",
        blocks: [
          {
            kind: "list",
            tone: "check",
            intro: "On the winter group trip, these are included and need no planning from you:",
            items: [
              "All Inner Line Permits",
              "Sharing-based accommodation through the trip",
              "Breakfast and dinner, from dinner on Day 2 to breakfast on Day 8",
              "Transport from Delhi to Shimla and return, and an SUV or tempo traveller for transfers and sightseeing",
              "Safety equipment — first aid, medical kit and oxygen cylinders",
            ],
          },
          {
            kind: "list",
            tone: "cross",
            intro: "And these are not, so budget for them:",
            items: [
              "5% GST on the trip cost",
              "Lunch on the highway, and food and beverages outside the included meals",
              "Any personal expenses",
              "Anything not named in the inclusions",
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "Spiti Valley Winter Group Trip — full itinerary, inclusions and packing list", href: "/spiti-valley/winter-spiti-valley-group-trip" },
      { label: "All Spiti Valley packages", href: "/spiti-valley" },
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    slug: "altitude-on-the-spiti-road",
    title: "Altitude on the Spiti road, and how the itinerary handles it",
    heading: "Altitude on the Spiti road",
    excerpt:
      "Kaza sits at about 11,980 ft and the villages above it go higher. Here is what that does to a body, what the day order is built to prevent, and the symptoms to report rather than push through.",
    categoryId: "before-you-go",
    image: "/images/blog/altitude-on-the-spiti-road.webp",
    imageAlt: "Kibber village under snow, high above Kaza in Spiti Valley",
    metaDescription:
      "How IndiaOnTrip plans acclimatisation into its winter Spiti itinerary: the altitude profile to Kaza at 11,980 ft, the symptoms to report, and who should speak to a doctor before booking.",
    intro: [
      "Spiti is high enough that altitude is a planning problem, not a footnote. The winter group itinerary climbs from the Sutlej valley to Kaza at roughly 11,980 ft — about 3,650 m — and the Hikkim, Komic and Langza villages sit higher still.",
      "This article is about what that means in practice and how the itinerary is built around it. It is general guidance, not medical advice.",
    ],
    sections: [
      {
        id: "the-profile",
        title: "The profile the itinerary follows",
        blocks: [
          {
            kind: "text",
            text:
              "The nine-day group route does not drive at Kaza. It goes Delhi, Shimla, Chitkul, Tabo — reached via Nako — then Kaza, then down to Kalpa, Shimla and back to Delhi. The nights before Kaza are spent progressively higher, which is the whole point of the order: the body is given the climb in stages rather than in one day.",
          },
          {
            kind: "table",
            intro: "The stops that set the altitude profile, as the itinerary lists them:",
            columns: ["Stop", "Role on the route"],
            rows: [
              ["Shimla", "Morning arrival after the overnight journey from Delhi"],
              ["Chitkul", "Last village in the Baspa valley"],
              ["Tabo", "Reached via Nako — the step before Spiti proper"],
              ["Kaza", "Spiti base, about 11,980 ft, and the trip's maximum altitude"],
              ["Kalpa", "Kinnaur Kailash views on the way back down"],
            ],
            note:
              "Acclimatisation is planned into the day order rather than left to luck — which is why the route returns through Kalpa instead of descending from Kaza to the plains in one run.",
          },
        ],
      },
      {
        id: "what-to-do",
        title: "What to do on arrival, and for the first days",
        blocks: [
          {
            kind: "list",
            intro: "The guidance we give every group, in the order it matters:",
            items: [
              "Climb gradually — which the itinerary does for you, so do not add an unplanned detour higher",
              "Drink plenty of water",
              "Rest on arrival rather than walking straight out to a viewpoint",
              "Avoid alcohol and smoking during the first days",
            ],
          },
          {
            kind: "text",
            text:
              "None of this is onerous and all of it is cheap insurance. The first evening at Kaza is the one most worth spending quietly.",
          },
        ],
      },
      {
        id: "symptoms",
        title: "Symptoms to report immediately",
        blocks: [
          {
            kind: "list",
            tone: "cross",
            intro:
              "Tell your trip captain straight away — not the next morning — about any of these:",
            items: ["Headache", "Nausea", "Dizziness", "Breathlessness"],
          },
          {
            kind: "note",
            tone: "warn",
            text:
              "Descending is the most reliable treatment for altitude sickness. That is why reporting early matters: a symptom raised at Kaza can be answered by losing altitude on a route that is already going down, and one hidden until it is severe cannot.",
          },
          {
            kind: "text",
            text:
              "Every group departure travels with an experienced guide and carries first aid, a medical kit and oxygen cylinders. A trip captain who knows on day one that you have a headache is in a position to act; the equipment is not a substitute for telling them.",
          },
        ],
      },
      {
        id: "before-you-book",
        title: "Who should speak to a doctor before booking",
        blocks: [
          {
            kind: "list",
            intro:
              "Before booking — not before packing, because the answer may change whether this trip is right for you at all:",
            items: [
              "Anyone with a heart, lung or blood-pressure condition",
              "Anyone who is pregnant",
              "Anyone taking regular medication",
            ],
          },
          {
            kind: "note",
            tone: "info",
            text:
              "Altitude medication should be carried only on a doctor's advice. It is on our packing list with that condition attached, and the condition is the important half.",
          },
          {
            kind: "note",
            tone: "confirm",
            text:
              "This article is general guidance only — verify with a medical professional before travel. It restates what the trip page says and is not a substitute for advice about your own health.",
          },
        ],
      },
    ],
    sources: [
      { label: "Spiti Valley Winter Group Trip — altitude guidance and day-by-day route", href: "/spiti-valley/winter-spiti-valley-group-trip" },
      { label: "What to pack for a winter Spiti trip", href: "/blogs/what-to-pack-for-winter-spiti" },
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    slug: "group-self-drive-or-private-spiti",
    title: "Group trip, self-drive or private: which winter Spiti trip fits you",
    heading: "Group, self-drive or private?",
    excerpt:
      "We run the same valley three ways. They differ in who drives, what the price is quoted against and how much the plan can bend — here is the comparison, from the three published itineraries.",
    categoryId: "choosing-a-trip",
    image: "/images/blog/group-self-drive-or-private-spiti.webp",
    imageAlt: "The Langza Buddha statue facing the snow peaks of Spiti Valley",
    metaDescription:
      "Compare IndiaOnTrip's three winter Spiti formats — the 8N/9D group trip, the 7N/8D 4x4 self-drive expedition and the 7N/8D private customised trip — on route, pricing basis and flexibility.",
    intro: [
      "We publish three winter Spiti trips. They are not tiers of the same product — they differ in who is driving, where you start, what the quoted price is measured against and how much of the plan you control.",
      "Everything below is taken from the three trip pages. Where a trip's source document is silent on something, this article says so rather than guessing.",
    ],
    sections: [
      {
        id: "at-a-glance",
        title: "The three, side by side",
        blocks: [
          {
            kind: "table",
            columns: ["", "Group trip", "4x4 self-drive", "Private customised"],
            rows: [
              ["Duration", "8N / 9D", "7N / 8D", "7N / 8D"],
              ["Starts and ends", "Delhi – Delhi", "Chandigarh – Chandigarh", "Delhi or Chandigarh — your choice"],
              ["Departures", "Fixed batches", "One fixed departure: 30 Jan – 06 Feb 2027", "None — you pick the dates"],
              ["Who drives", "Our driver", "You, in a convoy", "Our driver, private SUV"],
              ["Price quoted on", "Occupancy", "How you join the convoy", "Group size and pickup city"],
            ],
            note:
              "Durations, routes and pricing bases are as published on each trip page. Prices themselves are on those pages rather than here, so a rate change never leaves a stale figure in an article.",
          },
        ],
      },
      {
        id: "group-trip",
        title: "The winter group trip — 8N / 9D, Delhi to Delhi",
        blocks: [
          {
            kind: "text",
            text:
              "The longest of the three and the one that asks least of you. You assemble at ISBT Kashmiri Gate in Delhi, travel overnight to Shimla by semi-sleeper Volvo, and the route runs Shimla, Chitkul, Tabo via Nako, Kaza, Kalpa, Shimla and back. Nine days is what buys the gentler altitude profile.",
          },
          {
            kind: "list",
            tone: "check",
            intro: "It suits you if:",
            items: [
              "You would rather not drive at altitude in winter at all",
              "You want a fixed price on a fixed date with permits, stays and most meals already handled",
              "You are travelling solo or in a pair and want co-travellers",
              "The extra day for acclimatisation is worth more to you than the flexibility you give up",
            ],
          },
          {
            kind: "text",
            text:
              "It is quoted per person by occupancy, with 5% GST on top. A verified local trip captain travels with the group, and the departure carries first aid, a medical kit and oxygen cylinders.",
          },
        ],
      },
      {
        id: "self-drive",
        title: "The 4x4 winter self-drive expedition — 7N / 8D, Chandigarh to Chandigarh",
        blocks: [
          {
            kind: "text",
            text:
              "One fixed departure, 30 January to 6 February 2027, run as a convoy: Chandigarh, Kufri for the pre-expedition briefing, Kalpa, Nako, Tabo, then three nights at Kaza as the 4x4 exploration base, then Rampur, Shimla for the Grand Gala Night, and back to Chandigarh.",
          },
          {
            kind: "text",
            text:
              "The pricing is the part worth understanding before you compare it with the others. The expedition fee depends on how you join — bringing your own 4x4 costs less than taking a seat in a convoy vehicle — and a self-drive hire vehicle, if you need one, is billed separately on top. It is quoted per person on a double-sharing basis with 5% GST extra.",
          },
          {
            kind: "list",
            tone: "check",
            intro: "It suits you if:",
            items: [
              "Driving the road is the point, not the means",
              "You already own or can hire a capable 4x4, and want company and support on the route rather than a chauffeur",
              "A single fixed week in late January works for you",
              "Three nights in one base at Kaza appeals more than moving every night",
            ],
          },
          {
            kind: "note",
            tone: "confirm",
            text:
              "[To confirm with us before you book this one.] The operating deck does not state whether Inner Line Permits are included or each driver arranges their own, the minimum age and driving-licence requirements, or the hire vehicle's security deposit amount and terms. Ask us and we will get these in writing — we have not filled them in here because a guess on a driving requirement is the kind a traveller would arrive unable to meet.",
          },
        ],
      },
      {
        id: "private",
        title: "The private customised trip — 7N / 8D, Delhi or Chandigarh",
        blocks: [
          {
            kind: "text",
            text:
              "The same valley, driven for you, with the route and dates yours to set. The published version runs Narkanda via Shimla and Kufri, Sangla in the Baspa valley with a day visit to Chitkul, Tabo via the Khab bridge and Nako, Kaza as the base for the high villages, Kalpa for the Kinner Kailash views, a return halt at Shimla, and a drop back at whichever city you started from.",
          },
          {
            kind: "text",
            text:
              "It has no fixed departures. The rate is quoted per person on a double-sharing basis in a private SUV, and it moves with how many of you travel and which city you start from — a larger group brings the per-person figure down.",
          },
          {
            kind: "list",
            tone: "check",
            intro: "It suits you if:",
            items: [
              "Your dates are fixed by something other than our calendar",
              "You are a family or a group of friends who would rather not share with strangers",
              "You want to adjust the pace, the stays or the vehicle",
              "Starting from Chandigarh rather than Delhi saves you a day",
            ],
          },
        ],
      },
      {
        id: "how-to-decide",
        title: "The shortest way to decide",
        blocks: [
          {
            kind: "list",
            intro: "Three questions, in the order that settles it fastest:",
            items: [
              "Want to drive it yourself? Yes — the self-drive expedition, if the late-January week works.",
              "Are your dates flexible? Yes — the group trip, cheapest per person and the gentlest altitude profile. No — the private trip, which has no fixed departures.",
              "Travelling as a family or a set group? The private trip, where the per-person rate improves with group size.",
            ],
          },
          {
            kind: "note",
            tone: "info",
            text:
              "Still unsure? Send us the dates and the number of people and we will tell you which of the three we would put you on, including when the answer is the cheapest one.",
          },
        ],
      },
    ],
    sources: [
      { label: "Spiti Valley Winter Group Trip", href: "/spiti-valley/winter-spiti-valley-group-trip" },
      { label: "Spiti Valley 4x4 Winter Self-Drive Expedition", href: "/spiti-valley/winter-spiti-valley-self-drive-expedition" },
      { label: "Spiti Valley Winter Private Customized Trip", href: "/spiti-valley/winter-spiti-valley-private-trip" },
    ],
  },

  /* ------------------------------------------------------------------------ */
  {
    slug: "kerala-with-houseboat-route-guide",
    title: "Explore Kerala with Houseboat: what the 4N/5D route covers",
    heading: "Kerala with Houseboat, day by day",
    excerpt:
      "Cochin, Munnar, Thekkady, Alleppey and back — a short guide to how the five days are arranged, what the houseboat night includes, and the parts of the operator's document that are still open.",
    categoryId: "destination-guides",
    image: "/images/blog/kerala-houseboat-route-guide.webp",
    imageAlt: "Houseboats cruising the palm-lined Alleppey backwaters in Kerala",
    metaDescription:
      "A guide to IndiaOnTrip's 4N/5D Explore Kerala with Houseboat itinerary: the Cochin–Munnar–Thekkady–Alleppey route, what each day covers, and what is still to be confirmed.",
    intro: [
      "Kerala is the one route we sell that is not a season. The same 4N/5D itinerary runs all year, starting and finishing at Cochin, and it is sold privately rather than as a fixed departure.",
      "This is a short orientation to how the five days are arranged. The itinerary page carries the day-by-day detail; this explains the shape.",
    ],
    sections: [
      {
        id: "the-shape",
        title: "The shape of the route",
        blocks: [
          {
            kind: "text",
            text:
              "The route is a loop out of Cochin and back: Cochin, Munnar, Thekkady, Alleppey, Cochin. It climbs into the hills first and comes down to the water last, which puts the houseboat night near the end rather than the beginning.",
          },
          {
            kind: "table",
            columns: ["Stop", "What it is on this route"],
            rows: [
              ["Cochin", "Arrival and departure point"],
              ["Munnar", "The hill station leg"],
              ["Thekkady", "The second hill stop"],
              ["Alleppey", "The backwaters, and the houseboat"],
              ["Cochin", "Return and drop"],
            ],
          },
          {
            kind: "text",
            text:
              "Days two to five each open after breakfast, so breakfast is included on those. The houseboat day states its own meals outright.",
          },
        ],
      },
      {
        id: "transport",
        title: "What the transport covers",
        blocks: [
          {
            kind: "text",
            text:
              "Air-conditioned transport is quoted against a 550 km block for the whole trip, sized to the number of travellers, and includes toll, tax, parking, permits and driver bata. Distance beyond that block is charged separately, which is worth knowing if you plan to add a detour.",
          },
          {
            kind: "note",
            tone: "confirm",
            text:
              "[Per-day distances and drive times — not yet published.] The only distance the operator's document gives is the 550 km block the whole trip is quoted against. Our Spiti itineraries carry a measured figure for every day; this one has not had that treatment yet, so the per-day fields are bracketed on the trip page rather than guessed.",
          },
        ],
      },
      {
        id: "still-open",
        title: "What is still open on this itinerary",
        blocks: [
          {
            kind: "text",
            text:
              "We would rather you saw the gaps than discovered them. These are the points the operator's own document does not settle, carried through to the trip page as visible placeholders:",
          },
          {
            kind: "list",
            tone: "cross",
            items: [
              "Price. The document's inclusions refer to rates on a page that is not in the file, so every figure on the trip page shows as a placeholder until we confirm it",
              "Per-day road distances and drive times",
              "The Day 1 meal plan — Day 1 is an arrival transfer and names no meal, so it is marked for confirmation rather than assumed either way",
              "Hotel names and categories, weather, and the GST treatment",
              "The cancellation table skips 11 to 14 days before travel: it gives 30+ days, 20+ days, 15+ days and within 10 days, leaving that window undefined",
            ],
          },
          {
            kind: "note",
            tone: "info",
            text:
              "Ask us for the current rate and we will send it in writing with the itinerary, which is how every booking starts anyway. Our own Cancellation & Refund Policy covers the window the operator's table leaves open.",
          },
        ],
      },
    ],
    sources: [
      { label: "Explore Kerala with Houseboat — full itinerary", href: "/kerala/explore-kerala-with-houseboat" },
      { label: "All Kerala packages", href: "/kerala" },
      { label: "Cancellation & Refund Policy", href: "/cancellation-policy" },
    ],
    cta: {
      title: "Want the Kerala rate in writing?",
      text: "Send us your dates and group size and we will come back with the itinerary, the inclusions and the full cost before anything is due.",
      href: "/contact",
      label: "Ask for a Kerala quote",
    },
  },

  /* ------------------------------------------------------------------------ */
  {
    slug: "how-to-pay-and-spot-a-fake-request",
    title: "How to pay us — and how to spot a payment request that is not from us",
    heading: "Paying safely",
    excerpt:
      "We take nothing on this website and use exactly one account. Here is the order a real booking happens in, the details to check in your own banking app, and the four things we will never ask you for.",
    categoryId: "booking-and-payments",
    image: "/images/blog/how-to-pay-and-spot-a-fake-request.webp",
    imageAlt: "Indian rupee notes spread across a table",
    metaDescription:
      "How to pay IndiaOnTrip safely: the single published Canara Bank account and UPI ID, the order a real booking follows, and the four things we will never ask you for.",
    intro: [
      "Travel is a sector fraud follows, because the amounts are large, the bookings are remote and the traveller is often in a hurry. The defence is boring and effective: publish exactly one way to pay, and make every part of it checkable.",
      "This article is that, in one place. The authoritative version is the payments page, which carries the account details themselves.",
    ],
    sections: [
      {
        id: "the-order",
        title: "The order a real booking happens in",
        blocks: [
          {
            kind: "text",
            text:
              "Money is the last step, not the first. You get the itinerary, the inclusions and the full cost in writing before any amount is due. If someone is asking you to pay before you have that, the sequence is wrong regardless of how convincing the message looks.",
          },
          {
            kind: "quote",
            text:
              "We ask for money only after you have the itinerary, the cost and the confirmation in writing.",
            attribution: "From the payments page",
          },
        ],
      },
      {
        id: "how-to-pay",
        title: "The two ways to pay, and the one account",
        blocks: [
          {
            kind: "list",
            intro:
              "We accept UPI or a direct bank transfer, to a single Canara Bank current account published on the payments page. There is no third channel.",
            items: [
              "UPI — through Google Pay, PhonePe, Paytm, BHIM or any UPI app",
              "A direct bank transfer to the published Canara Bank account",
            ],
          },
          {
            kind: "subheading",
            text: "The one field worth checking before you confirm",
          },
          {
            kind: "text",
            text:
              "Your banking or UPI app shows the account holder's name before you confirm a transfer. On the payments page, the account holder is listed first for exactly that reason: it is the one field you can verify yourself, in your own app, against what we have published. If the name your app shows is anything else, stop and call us.",
          },
          {
            kind: "note",
            tone: "warn",
            text:
              "Check the holder name in your app, not the account number in the message you were sent. A fraudulent message can quote a correct-looking number; it cannot change what your bank shows the account is called.",
          },
        ],
      },
      {
        id: "never",
        title: "Four things we will never ask you for",
        blocks: [
          {
            kind: "list",
            tone: "cross",
            intro:
              "This website has no checkout, no card field and no saved payment instrument anywhere on it. So we will never ask for:",
            items: [
              "A card number",
              "A CVV",
              "A PIN",
              "An OTP",
            ],
          },
          {
            kind: "text",
            text:
              "Nobody from IndiaOnTrip needs any of the four to take a booking, which makes them a clean test. A request for any of them is not from us, whatever name, number or logo it arrives under.",
          },
          {
            kind: "list",
            tone: "cross",
            intro: "Treat these as warning signs too:",
            items: [
              "A payment link to a site that is not ours, or a QR code sent by message rather than the one published on our payments page",
              "An account in any name other than the published holder",
              "Pressure to pay immediately to hold a seat, before you have the written confirmation",
              "A request to pay a different amount than your confirmation names, or to a 'new' account because the usual one is 'under maintenance'",
            ],
          },
        ],
      },
      {
        id: "if-in-doubt",
        title: "If something looks wrong",
        blocks: [
          {
            kind: "text",
            text:
              "Stop and call the number published on this site before you transfer anything. Do not call a number from the suspicious message, and do not continue the conversation in the channel it arrived in. A genuine booking will still be there in ten minutes; a transfer will not come back.",
          },
          {
            kind: "note",
            tone: "info",
            text:
              "We are reachable Monday to Saturday, 10 am to 7 pm. The enquiry form and WhatsApp stay open around the clock — we reply within those hours.",
          },
        ],
      },
    ],
    sources: [
      { label: "Payment modes — the account, the UPI ID and the QR code", href: "/payments" },
      { label: "Terms & Conditions — pricing and payments", href: "/terms-conditions" },
      { label: "Privacy Policy — what we do with your details", href: "/privacy-policy" },
    ],
    cta: {
      title: "Not sure a message is from us?",
      text: "Forward it to us before you act on it. We would far rather check a genuine message twice than have you pay a fraudulent one once.",
      href: "/contact",
      label: "Check with us first",
    },
  },
];

/* -------------------------------------------------------------------------- */

/**
 * Words in a block, counting only the text a reader actually reads — intros,
 * paragraphs, list items, pair labels and bodies, table cells and quotes.
 */
function blockWords(block: ProseBlock): number {
  const parts: string[] = [];

  switch (block.kind) {
    case "text":
    case "subheading":
      parts.push(block.text);
      break;
    case "list":
      if (block.intro) parts.push(block.intro);
      parts.push(...block.items);
      break;
    case "pairs":
      if (block.intro) parts.push(block.intro);
      block.items.forEach((item) => parts.push(item.label, item.text));
      break;
    case "table":
      if (block.intro) parts.push(block.intro);
      if (block.note) parts.push(block.note);
      parts.push(...block.columns, ...block.rows.flat());
      break;
    case "quote":
      parts.push(block.text);
      if (block.attribution) parts.push(block.attribution);
      break;
    case "note":
      parts.push(block.text);
      break;
  }

  return parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Reading time from the real word count at 200 words a minute, floored at one
 * minute. Derived rather than written by hand so it cannot end up claiming
 * "4 min read" over two paragraphs — the number moves when the article does.
 */
function readMinutes(post: BlogPostInput): number {
  const words =
    post.intro.join(" ").trim().split(/\s+/).filter(Boolean).length +
    post.sections.reduce(
      (total, section) =>
        total +
        section.title.split(/\s+/).filter(Boolean).length +
        section.blocks.reduce((sum, block) => sum + blockWords(block), 0),
      0,
    );

  return Math.max(1, Math.round(words / 200));
}

export const blogPosts: BlogPost[] = posts.map((post) => ({
  ...post,
  readMinutes: readMinutes(post),
}));

export const blogPostsBySlug: Record<string, BlogPost> = Object.fromEntries(
  blogPosts.map((post) => [post.slug, post]),
);

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPostsBySlug[slug];
}

export const blogCategoriesById: Record<string, BlogCategory> = Object.fromEntries(
  blogCategories.map((category) => [category.id, category]),
);

/** How many posts sit under each category — drives the filter row's counts. */
export function blogCategoryCount(categoryId: string): number {
  return blogPosts.filter((post) => post.categoryId === categoryId).length;
}

/**
 * Other posts to show at the foot of an article: same category first, then
 * whatever else is published, so a two-post category still fills the row.
 */
export function relatedBlogPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPost(slug);
  if (!current) return blogPosts.slice(0, limit);

  const sameCategory = blogPosts.filter(
    (post) => post.slug !== slug && post.categoryId === current.categoryId,
  );
  const rest = blogPosts.filter(
    (post) => post.slug !== slug && post.categoryId !== current.categoryId,
  );

  return [...sameCategory, ...rest].slice(0, limit);
}

/*
  Fail the build rather than render a filter chip that matches nothing, or a
  post filed under a category the filter row has no button for. Same class of
  silent breakage `data/trips/index.ts` guards against.
*/
const unknownCategories = blogPosts
  .filter((post) => !blogCategoriesById[post.categoryId])
  .map((post) => `${post.slug} → ${post.categoryId}`);

const duplicateSlugs = blogPosts
  .map((post) => post.slug)
  .filter((slug, index, all) => all.indexOf(slug) !== index);

if (unknownCategories.length > 0 || duplicateSlugs.length > 0) {
  throw new Error(
    [
      "data/blog.ts is inconsistent.",
      unknownCategories.length > 0 &&
        `Post filed under a category that is not declared: ${unknownCategories.join(", ")}.`,
      duplicateSlugs.length > 0 && `Duplicate post slugs: ${duplicateSlugs.join(", ")}.`,
    ]
      .filter(Boolean)
      .join(" "),
  );
}
