import type { Trip } from "@/types/trip";
import { keralaPackagesExcept } from "../packages";

/**
 * Explore Kerala with Houseboat — 4N / 5D, Cochin to Cochin.
 *
 * Built from the operator's own branded "Explore Kerala with Houseboat"
 * itinerary PDF (India On Trip, 11 pages). Every day's bullets, the inclusions,
 * the exclusions, the payment policy and the cancellation table below are that
 * document's wording, tidied only for grammar and house style.
 *
 * What the document does NOT contain, and so is a visible placeholder here:
 *
 * - Any price at all. The PDF's inclusions refer to "AC transportation as per
 *   the pax size as mentioned above" and "hotel/resort rooms as mentioned
 *   above", but the page those rates were on is not in the file. Every figure
 *   in `pricing` and `privateRates` is therefore null and renders as ₹[Price].
 * - Drive times and road distances per day. The only distance the document
 *   gives is the 550 km block the whole trip's transport is quoted against,
 *   which is carried in the exclusions and the quick facts. Per-day figures are
 *   left bracketed rather than guessed — the Spiti files' figures were each
 *   read off Google Maps, and nothing here has had that treatment yet.
 * - A meal plan for Day 1. Days 2 to 5 each open "after breakfast", so
 *   breakfast is included on those; the houseboat day states its own meals
 *   outright. Day 1 is an arrival transfer and names no meal, so it is marked
 *   for confirmation rather than assumed either way.
 * - Weather, hotel names and categories, GST treatment, and all three reviews.
 *
 * Two things in the source worth putting back to the operator:
 *
 * - The cancellation table skips 11–14 days: it gives 30+ days 90%, 20+ days
 *   60%, 15+ days 40%, and "within 10 days" nil, leaving 11 to 14 days before
 *   travel undefined. The row below says so instead of filling the gap.
 * - "including tall, tax, parking, permit & driver bata" in the inclusions is
 *   a typo for "toll", and is written as toll here.
 *
 * The PDF's contact page also carries a Mohali address (SCO-103, 2nd Floor,
 * Cabin-3, Balongi, Mohali 140301), a second phone and GSTIN 03DXNPM0595M1ZX,
 * none of which match `data/site.ts`. Left alone deliberately — that is a
 * business-details decision, not an itinerary one.
 */
export const exploreKeralaWithHouseboat: Trip = {
  title: "Explore Kerala with Houseboat",
  slug: "explore-kerala-with-houseboat",
  destination: "Kerala",
  destinationHref: "/kerala",
  shortName: "Kerala with Houseboat",
  /** Kerala is not sold by season — the same itinerary runs all year. */
  season: "Year-Round",
  /** Reads as a noun phrase: the SEO description interpolates it directly. */
  type: "Private Trip",
  duration: "4N / 5D",

  route: ["Cochin", "Munnar", "Thekkady", "Alleppey", "Cochin"],
  routeStops: [
    { name: "Cochin", note: "Arrival — airport or Ernakulam railway station" },
    { name: "Munnar", note: "Two nights in the tea hills" },
    { name: "Thekkady", note: "Spice plantations and Periyar" },
    { name: "Alleppey", note: "Overnight on a Kerala houseboat" },
    { name: "Cochin", note: "Drop — airport or Ernakulam railway station" },
  ],

  /*
    Wired 2026-12-11 from the owner's own "India On Trip Kerala Itinerary" PDF,
    which is IndiaOnTrip-branded throughout — unlike the Spiti source decks.
    Ordered to follow the itinerary: arrive Cochin, two days in Munnar,
    Thekkady, then the Alleppey backwaters.

    Each alt describes the photo that is actually there, not the photo the slot
    was waiting for. The deck carries no spice-plantation shot, so the Thekkady
    slot that asked for one is filled by the Kalaripayattu performance the same
    day includes, and the alt says so.

    These are under the 1600 x 1200 gallery spec — the deck's own embedded
    rasters are 720–1440px wide, and nothing is gained by padding them out.
  */
  gallery: [
    {
      src: "/images/gallery/kerala-fort-kochi-fishing-nets.svg",
      alt: "Chinese fishing nets silhouetted against a pink and blue dusk sky at Fort Kochi",
    },
    {
      src: "/images/gallery/kerala-munnar-hills-reservoir.svg",
      alt: "Tea-covered hills falling away to a reservoir below the Western Ghats near Munnar",
    },
    {
      src: "/images/gallery/kerala-munnar-tea-hills.svg",
      alt: "Contour-planted tea bushes curving across the rolling hills around Munnar",
    },
    {
      src: "/images/gallery/kerala-munnar-tea-sunrise.svg",
      alt: "Sunrise burning orange over the Munnar tea estates and the ridges beyond",
    },
    {
      src: "/images/gallery/kerala-kalaripayattu.svg",
      alt: "Two Kalaripayattu performers mid-leap with sword and shield on a Kerala beach",
    },
    {
      src: "/images/gallery/kerala-houseboat-moored.svg",
      alt: "A traditional thatched Kerala houseboat moored among coconut palms on the Alleppey backwaters",
    },
    {
      src: "/images/gallery/kerala-houseboat-cruise.svg",
      alt: "A Kerala houseboat cruising open backwater between palm-lined banks near Alleppey",
    },
  ],

  facts: [
    { icon: "clock", label: "Duration", value: "4N / 5D" },
    { icon: "pin", label: "Start & End", value: "Cochin" },
    { icon: "user", label: "Trip Type", value: "Private Trip" },
    { icon: "car", label: "Transport", value: "AC vehicle · 550 km block" },
    { icon: "bed", label: "Stays", value: "3 hotel nights + 1 houseboat" },
  ],

  includedStrip: [
    { icon: "car", label: "AC Transport" },
    { icon: "bed", label: "Hotels" },
    { icon: "droplet", label: "Houseboat" },
    { icon: "utensils", label: "Onboard Meals" },
    { icon: "compass", label: "Sightseeing" },
  ],

  trust: [
    "AC vehicle sized to your group, with driver",
    "A full night on a traditional Kerala houseboat",
    "Airport and railway station transfers at both ends",
  ],

  about: {
    heading: "About this Kerala trip",
    intro:
      "Five days across the three landscapes Kerala is known for: the tea hills of Munnar, the spice country around Thekkady, and a night afloat on the Alleppey backwaters. It begins and ends at Cochin, so you can fly or take the train in and out of the same city.",
    more: [
      "The route climbs first. From Cochin the road runs up into the Western Ghats past the Cheeyappara and Valara waterfalls, with two nights at Munnar — enough for a full day covering Eravikulam National Park, Mattupetty Dam, Echo Point, Kundala Lake, Top Station and the Tea Museum without rushing any of them.",
      "Then it comes back down. Thekkady adds a spice plantation walk, boating on Periyar Lake where availability allows, and a Kalaripayattu performance in the evening. Day four hands you over to a houseboat around noon at Alleppey, with lunch, evening tea and dinner cooked on board and the night spent on the water. Day five is a drive back to Cochin and the drop.",
      "The trip is run privately, so dates are yours and the vehicle is sized to your group. Transport is quoted against a 550 km block for the whole itinerary; anything beyond it is charged separately.",
    ],
  },

  highlights: [
    "Cheeyappara and Valara waterfalls on the drive up from Cochin",
    "Photo halts at the viewpoints and tea plantations of the Western Ghats",
    "Eravikulam National Park (Rajamalai), home of the endangered Nilgiri Tahr",
    "Mattupetty Dam and the echoes at Echo Point",
    "Kundala Lake and the panoramas from Top Station",
    "The Tea Museum and the story of tea in Munnar",
    "A spice plantation tour — cardamom, pepper, cinnamon and cloves",
    "Boating on Periyar Lake, wildlife along the forested banks (subject to availability)",
    "A traditional Kalaripayattu martial arts performance at Thekkady",
    "A full night aboard a Kerala houseboat at Alleppey, the \"Venice of the East\"",
    "Lunch, evening tea with snacks and dinner cooked on board",
    "Cochin's Chinese fishing nets and harbour front on the final day",
  ],

  months: [
    {
      name: "October",
      temp: "[Temperature range]",
      snow: "[Rainfall]",
      text: "[The operator's itinerary gives no weather guidance — confirm before publishing.]",
    },
    {
      name: "November",
      temp: "[Temperature range]",
      snow: "[Rainfall]",
      text: "[The operator's itinerary gives no weather guidance — confirm before publishing.]",
    },
    {
      name: "December",
      temp: "[Temperature range]",
      snow: "[Rainfall]",
      text: "[The operator's itinerary gives no weather guidance — confirm before publishing.]",
    },
    {
      name: "January",
      temp: "[Temperature range]",
      snow: "[Rainfall]",
      text: "[The operator's itinerary gives no weather guidance — confirm before publishing.]",
    },
  ],

  places: [
    { name: "Munnar", text: "Tea estates and misty hills" },
    { name: "Eravikulam", text: "National park and the Nilgiri Tahr" },
    { name: "Mattupetty", text: "Reservoir ringed by green hills" },
    { name: "Echo Point", text: "Echoes across the valley" },
    { name: "Kundala Lake", text: "Quiet water, good for photographs" },
    { name: "Top Station", text: "Panoramas over the Western Ghats" },
    { name: "Tea Museum", text: "How tea came to these hills" },
    { name: "Thekkady", text: "Spice gardens and wildlife" },
    { name: "Periyar Lake", text: "Boating along forested banks" },
    { name: "Alleppey", text: "The Venice of the East" },
    { name: "Backwaters", text: "Palm-lined canals and paddy fields" },
    { name: "Cochin", text: "Chinese fishing nets and the old harbour" },
  ],

  altitude: {
    title: "Good to know before you travel",
    points: [
      "Kerala is humid and warm at sea level and noticeably cooler in the Munnar hills, where evenings can need a light layer. Carry light cotton clothing for the backwaters and something warmer for the two nights up at Munnar.",
      "Boating at Periyar Lake runs subject to availability on the day — tickets are limited and the lake can close at short notice — so it is listed in the itinerary as a planned activity rather than a guaranteed one.",
      "Transport on this package is quoted against a 550 km block for the whole trip. Detours and extra running beyond that block are chargeable, so tell us up front about any stop you want added.",
    ],
    note: "General guidance only — confirm the details that matter to you when you enquire.",
  },

  itineraryPdf: "",

  days: [
    {
      n: 1,
      title: "Arrival at Cochin → Munnar",
      summary: "Up into the hills past the Cheeyappara and Valara waterfalls.",
      details: [
        "On arrival at Cochin International Airport or Ernakulam Railway Station, you will be welcomed by our driver and proceed towards the hill station of Munnar",
        "The journey itself is a visual delight as the landscape gradually transforms into misty mountains and lush greenery",
        "En route, stop at the Cheeyappara and Valara waterfalls, with photo halts at scenic viewpoints and sprawling tea plantations",
        "On reaching Munnar, check in to your hotel and relax — the rest of the day is at leisure in the cool hill climate",
        "Overnight stay at Munnar",
      ],
      drive: "[Drive time — confirm]",
      distance: "[Distance — confirm]",
      stay: "Munnar",
      meals: "[Meal plan — confirm]",
    },
    {
      n: 2,
      title: "Full day Munnar sightseeing",
      summary: "Eravikulam, Mattupetty, Echo Point, Kundala, Top Station and the Tea Museum.",
      details: [
        "After breakfast, proceed for a full-day sightseeing tour of Munnar, renowned for its scenic landscapes and lush tea plantations",
        "Begin at Eravikulam National Park (Rajamalai), home to the endangered Nilgiri Tahr, with sweeping views of rolling hills",
        "Continue to Mattupetty Dam, a reservoir surrounded by verdant hills, followed by Echo Point where natural echoes resonate across the valley",
        "Proceed to Kundala Lake, a serene spot for relaxation and photography, and on to Top Station for panoramic views of the Western Ghats",
        "Conclude at the Tea Museum, covering the history and evolution of tea cultivation in the region",
        "Return to the hotel by evening — overnight stay in Munnar",
      ],
      drive: "[Drive time — confirm]",
      distance: "[Distance — confirm]",
      stay: "Munnar",
      meals: "Breakfast",
    },
    {
      n: 3,
      title: "Munnar → Thekkady, spice plantation tour",
      summary: "Cardamom and pepper gardens, Periyar Lake and a Kalaripayattu performance.",
      details: [
        "After breakfast, check out and drive to Thekkady, known for its wildlife and aromatic spice gardens",
        "On arrival, check in to the hotel and set out on a spice plantation tour covering cardamom, pepper, cinnamon and cloves",
        "Later, enjoy a scenic boating experience at Periyar Lake (subject to availability), with chances to spot wildlife along the forested banks",
        "In the evening, watch a traditional Kalaripayattu martial art performance showcasing Kerala's ancient combat techniques",
        "Free time afterwards to explore the local markets — overnight stay at Thekkady",
      ],
      drive: "[Drive time — confirm]",
      distance: "[Distance — confirm]",
      stay: "Thekkady",
      meals: "Breakfast",
    },
    {
      n: 4,
      title: "Thekkady → Alleppey, houseboat experience",
      summary: "Board around noon and cruise the backwaters, with the night spent on board.",
      details: [
        "After breakfast, check out and proceed to Alleppey, popularly known as the \"Venice of the East\"",
        "Around noon, board your traditional Kerala houseboat and begin a relaxing cruise through the backwaters",
        "Glide past palm-lined canals, lush paddy fields and village life along the water",
        "Freshly prepared meals are served on board — lunch, evening tea with snacks, and dinner",
        "As the day ends, take in the quiet of the backwaters under a starlit sky — overnight stay on the houseboat at Alleppey",
      ],
      drive: "[Drive time — confirm]",
      distance: "[Distance — confirm]",
      stay: "Houseboat, Alleppey",
      meals: "Breakfast, Lunch, Evening tea & snacks, Dinner",
    },
    {
      n: 5,
      title: "Alleppey → Cochin, sightseeing & departure",
      summary: "Disembark after breakfast and drive back to Cochin for the drop.",
      details: [
        "After breakfast, disembark from the houseboat and drive to Cochin",
        "Evening drop to Ernakulam Railway Station or Cochin International Airport, with unforgettable memories",
      ],
      drive: "[Drive time — confirm]",
      distance: "[Distance — confirm]",
      stay: "Trip ends",
      meals: "Breakfast",
    },
  ],

  inclusions: [
    "AC transportation as per the pax size, including toll, tax, parking, permit and driver bata",
    "Hotel / resort rooms as per the itinerary",
    "Houseboat cruise as per the itinerary, with lunch, evening tea with snacks and dinner on board",
    "Sightseeing as per the itinerary",
  ],

  exclusions: [
    "Any extra transfers, meals or services not mentioned in the itinerary",
    "Entrance fees for monuments and other tourist attractions",
    "Tips and personal expenses",
    "Transportation is quoted against a 550 km block — extra kilometres are chargeable",
    "Anything not specifically mentioned under the inclusions",
  ],

  pricing: {
    /** No rate appears anywhere in the operator's itinerary — see the file note. */
    fromPrice: null,
    oldPrice: null,
    offer: "Quoted on your group size — ask us",
    occupancy: [{ id: "double", label: "Double Sharing", short: "Double", price: null }],
    gst: "[GST treatment — confirm]",
    booking: "5% to block, 35% more within 3 days",
  },

  batchMonths: [],
  batches: [],

  privateRates: {
    basis:
      "Sold privately and quoted on how many of you travel — the AC vehicle is sized to the pax count — and on the hotel category you choose. The operator's itinerary does not publish a rate card, so every figure below is a placeholder until it is confirmed.",
    tables: [
      {
        heading: "Package rate",
        caption: "AC vehicle sized to your group · 550 km block · double sharing",
        rows: [
          { label: "2 people", price: null },
          { label: "4 people", price: null },
          { label: "6 people", price: null },
        ],
      },
    ],
    larger: "Travelling with more than 6, or want a different hotel category? Tell us the group and we will quote for it.",
    notes: [
      "Payment: 5% of the package cost blocks and holds the services for up to 3 days. A further 35% within those 3 days confirms them, and the balance is due 7 days before the travel date.",
      "The registration amount paid at the time of booking is non-refundable and interest-free.",
      "Transport covers a 550 km block for the whole trip. Extra kilometres, entrance fees and tips are not included.",
    ],
  },

  packing: [
    {
      title: "Clothing",
      icon: "shirt",
      items: [
        "Light cotton clothing for the backwaters and the coast",
        "A light jacket or sweater for the Munnar evenings",
        "Modest clothing for plantation walks and performances",
        "A change of clothes for the houseboat night",
        "Rain jacket or poncho in the wetter months",
      ],
    },
    {
      title: "Footwear & Bags",
      icon: "boot",
      items: [
        "Comfortable walking shoes for Eravikulam and the spice gardens",
        "Sandals or slip-ons for the houseboat",
        "A day pack for sightseeing",
        "Towel",
      ],
    },
    {
      title: "Documents & Essentials",
      icon: "idcard",
      items: [
        "ID card — Aadhaar, driving licence or passport",
        "Cash for entrance fees, tips and personal expenses",
        "Power bank and charger",
        "Sunglasses and a hat",
        "Refillable water bottle",
        "Camera",
      ],
    },
    {
      title: "Medicines & Toiletries",
      icon: "pill",
      items: [
        "Personal prescription medicines",
        "Basic first-aid kit",
        "Mosquito repellent",
        "Sunscreen",
        "Sanitiser",
        "Any motion-sickness tablets you normally need",
      ],
    },
  ],

  responsible: [
    { icon: "recycle", text: "Avoid single-use plastic — carry a refillable bottle" },
    { icon: "leaf", text: "Keep the backwaters clean — nothing goes over the side" },
    { icon: "temple", text: "Respect local customs at temples and performances" },
    { icon: "store", text: "Buy spices and crafts from local growers and sellers" },
    { icon: "droplet", text: "Watch wildlife from a distance at Periyar and Eravikulam" },
  ],

  /** Straight from the operator's payment policy page. */
  paymentPolicy: {
    rows: [
      {
        stage: "Blocking amount",
        amount: "5% of the total package cost",
        due: "On booking — holds the services for a maximum of 3 days",
      },
      {
        stage: "Advance",
        amount: "A further 35% of the total package cost",
        due: "Within 3 days of blocking, to confirm the services",
      },
      {
        stage: "Balance",
        amount: "The remaining 60%",
        due: "Cleared before 7 days of the travel date",
      },
    ],
    notes: [
      "The registration amount paid at the time of booking is non-refundable and interest-free.",
      "[Accepted payment modes — confirm]",
      "[Whether GST is included in the quoted package cost — confirm]",
    ],
  },

  /** The operator's cancellation table, including the gap it leaves. */
  cancellationPolicy: {
    rows: [
      { period: "More than 30 days before travel", refund: "90% refund" },
      { period: "More than 20 days before travel", refund: "60% refund" },
      { period: "More than 15 days before travel", refund: "40% refund" },
      { period: "11–14 days before travel", refund: "[Not stated in the operator's policy — confirm]" },
      { period: "Within 10 days of travel", refund: "No refund" },
    ],
    link: "/cancellation-policy",
  },

  faqs: [
    {
      q: "Where does the trip start and end?",
      a: "Cochin, both ends. You are picked up on Day 1 at Cochin International Airport or Ernakulam Railway Station, and dropped back at either on the evening of Day 5.",
    },
    {
      q: "How much does it cost?",
      a: "The package is quoted on your group size — the AC vehicle is sized to the pax count — and on the hotel category you choose. The operator's itinerary does not carry a published rate card, so send us your dates and group and we will quote it.",
    },
    {
      q: "When do I pay?",
      a: "5% of the total package cost blocks and holds the services for a maximum of 3 days. A further 35% within those 3 days confirms them. The balance is cleared before 7 days of the travel date. The registration amount paid at the time of booking is non-refundable and interest-free.",
    },
    {
      q: "What is the cancellation policy?",
      a: "Cancelling more than 30 days before travel is eligible for a 90% refund, more than 20 days for 60%, and more than 15 days for 40%. Cancelling within 10 days of travel is not eligible for any refund. The operator's policy does not state a figure for 11 to 14 days before travel — ask us and we will confirm it in writing before you book.",
    },
    {
      q: "Which meals are included?",
      a: "Breakfast on Days 2 to 5 at the hotels, and on the houseboat day, lunch, evening tea with snacks and dinner cooked on board. Day 1 is an arrival transfer and the itinerary names no meal for it — ask us to confirm. Any meal not listed in the itinerary is excluded.",
    },
    {
      q: "What does the houseboat night include?",
      a: "You board a traditional Kerala houseboat at Alleppey around noon on Day 4 and cruise the backwaters past palm-lined canals and paddy fields. Lunch, evening tea with snacks and dinner are prepared on board, and the night is spent on the boat.",
    },
    {
      q: "Is the Periyar Lake boating guaranteed?",
      a: "No. It is listed in the Day 3 itinerary as subject to availability — tickets are limited and the lake can close at short notice. Everything else that day, the spice plantation tour and the Kalaripayattu performance, runs as scheduled.",
    },
    {
      q: "How is the transport charged?",
      a: "An AC vehicle sized to your group, with toll, tax, parking, permit and driver bata included. It is quoted against a 550 km block for the whole trip; kilometres beyond that block are chargeable, so tell us up front about any detour you want.",
    },
    {
      q: "Are entrance fees included?",
      a: "No. Entrance fees for monuments and other tourist attractions are excluded, as are tips and personal expenses. Carry some cash for them — Eravikulam National Park, the Tea Museum and the Periyar boating each charge at the gate.",
    },
    {
      q: "Where do we stay?",
      a: "Two nights at Munnar, one at Thekkady and one on the houseboat at Alleppey — four nights in all. Hotel and resort rooms are included as per the itinerary. [Hotel names and category — confirm.]",
    },
    {
      q: "Can the itinerary be changed?",
      a: "Yes — the trip is run privately, so the dates and the pace are yours and stops can be added or dropped. Extra running beyond the 550 km transport block is charged separately, and a change of hotel category changes the quote.",
    },
    {
      q: "Is GST included in the price?",
      a: "[Confirm — the operator's itinerary does not state how GST is applied to the package cost.]",
    },
  ],

  reviews: [
    {
      name: "[Traveller Name]",
      initials: "TN",
      city: "[City]",
      dest: "Kerala with Houseboat",
      text: "[Sample review text — replace with a real traveller review. Nothing on this card is a genuine quote.]",
    },
    {
      name: "[Traveller Name]",
      initials: "TN",
      city: "[City]",
      dest: "Kerala with Houseboat",
      text: "[Sample review text — replace with a real traveller review. Nothing on this card is a genuine quote.]",
    },
    {
      name: "[Traveller Name]",
      initials: "TN",
      city: "[City]",
      dest: "Kerala with Houseboat",
      text: "[Sample review text — replace with a real traveller review. Nothing on this card is a genuine quote.]",
    },
  ],

  relatedTrips: keralaPackagesExcept(["Explore Kerala with Houseboat"]),

  cta: {
    heading: "Plan Your Kerala Trip",
    text: "Tell us your dates and group size, and we'll quote the package and confirm the stays.",
  },

  enquiryConfig: {
    packageName: "Explore Kerala with Houseboat (4N / 5D)",
    sourcePage: "/kerala/explore-kerala-with-houseboat",
  },
};
