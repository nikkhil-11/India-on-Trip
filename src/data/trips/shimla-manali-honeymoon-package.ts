import type { Trip } from "@/types/trip";
import { himachalPackagesExcept } from "../packages";

/**
 * Shimla – Manali Romantic Honeymoon Package — 5N / 6D, Delhi or Chandigarh
 * round trip.
 *
 * Built from "Shimla Manali 5 Nights 6 Days - (Honeymoon Package).pdf"
 * (14 pages, supplied 2026-12-24). Every day's bullets, the inclusions, the
 * exclusions, the hotel plan, the eight package rates and the booking terms
 * below are that document's wording, tidied only for grammar and house style.
 *
 * The PDF is branded **Take Your Yatra**, a different operator. As with the
 * Go Vacationn Spiti sheets, only the itinerary content was used. Their phone,
 * email, office address, bank account, UPI ID and payment QR, their
 * "Why travel with us" credential claims (Himachal Tourism / MSME registered,
 * 1000+ trips, 5 years), their six named Google reviews and every photograph in
 * the deck were deliberately NOT copied: they describe or show another
 * business and its customers.
 *
 * Rates are PER COUPLE, the owner's call on 2026-12-24. The PDF itself prints
 * "Package costing 25,999/-" with no basis, so `pricing.unit` and every
 * `privateRates` table carry "per couple" explicitly rather than inheriting the
 * site-wide "per person" default.
 *
 * Drive times and distances are not in the PDF. They come from Google Maps,
 * read on 24 Dec 2026 in Driving mode with "Leave now" (live traffic), taking
 * the route Maps ranked fastest. Unlike the Spiti files, no 30 minutes was
 * taken off. Sightseeing days are measured as round trips from the hotel town:
 * Day 2 Shimla → Kufri → Shimla, Day 4 Mall Road → Hadimba Devi → Vashisht →
 * Mall Road, Day 5 Manali → Solang Valley → Manali, so they leave out the
 * short hops between town stops. Shimla → Manali comes back via NH205 and NH3,
 * the Bilaspur–Mandi road the itinerary describes.
 *
 * What the document does NOT contain, and so is a visible placeholder here:
 *
 * - Whether GST is included in the package rates.
 * - A cancellation table. Its last page has a "Cancel & Return Policy" button
 *   that links out of the PDF, so the site-wide policy is linked instead.
 * - Which months the package runs. Its snow point is "depending on weather and
 *   road access", so it is filed as Year-Round rather than as a winter trip.
 *
 * Hotel names are copied as the PDF spells them ("Marrigold Greenpark",
 * "Hotel Magestic Mountains", "Himalayan Spurge"), since a property's own
 * spelling cannot be inferred from a likely typo. Worth checking with the
 * operator before the page goes public.
 */
export const shimlaManaliHoneymoonPackage: Trip = {
  title: "Shimla – Manali Romantic Honeymoon Package",
  slug: "shimla-manali-honeymoon-package",
  destination: "Himachal",
  destinationHref: "/himachal",
  shortName: "Shimla – Manali Honeymoon",
  /** No season stated; Solang's snow point is "depending on weather". */
  season: "Year-Round",
  /** Reads as a noun phrase: the SEO description interpolates it directly. */
  type: "Honeymoon Package",
  duration: "5N / 6D",

  route: ["Delhi / Chandigarh", "Shimla", "Manali", "Delhi / Chandigarh"],
  routeStops: [
    { name: "Delhi / Chandigarh", note: "Pickup in a private vehicle" },
    { name: "Shimla", note: "Two nights — Mall Road, The Ridge and a day out to Kufri" },
    { name: "Manali", note: "Three nights — local sightseeing, Solang Valley and the honeymoon evening" },
    { name: "Delhi / Chandigarh", note: "Drop at your preferred location" },
  ],

  /*
    Six honeymoon frames from the operator's deck lead (see the note inside
    the array), then openly licensed frames from Wikimedia Commons, ordered to
    follow the itinerary: Shimla's skyline and Mall on Days 1–2, Kufri on Day 2, the Beas
    on the Day 3 drive, Hadimba Devi and Old Manali on Day 4, Solang on Day 5.
    Source, author and licence for each are in `public/images/CREDITS.md` and
    `data/imageCredits.ts`. The two Shimla frames are shared with the winter
    Spiti pages, which pass through Shimla too.

    The Kufri frame is only 1280 x 960, under the 1600 x 1200 gallery spec —
    it is the only usable Kufri photograph on Commons, and reads fine as a
    thumbnail but softens in the lightbox.
  */
  gallery: [
    /*
      The honeymoon frames lead. They are the operator's own deck photographs,
      added at the owner's request on 2026-12-24, so they are not listed in
      CREDITS.md (which covers only openly licensed files). They were cut from
      the PDF with the deck's baked-in drop shadow trimmed off. Most are only
      ~430–680px wide, so they soften in the lightbox.

      Left out of the deck: its Take Your Yatra-bannered group photos, a
      "Delhi to Shimla Taxi" advert carrying another cab company's name, and
      a couple holding ice skates in front of the Canadian Rockies, which
      would show a traveller somewhere this trip does not go.
    */
    {
      src: "/images/gallery/honeymoon-couple-balcony.webp",
      alt: "A couple wrapped in a blanket on a wooden balcony, looking out over a snow-capped valley town and river",
    },
    {
      src: "/images/gallery/honeymoon-couple-snow.webp",
      alt: "A man lifting his partner for a kiss among snow-laden pine trees",
    },
    {
      src: "/images/gallery/honeymoon-decorated-room.webp",
      alt: "A hotel bed decorated for a honeymoon with rose petals, a heart of petals and red balloons",
    },
    {
      src: "/images/gallery/honeymoon-bonfire.webp",
      alt: "A couple sitting together beside a bonfire on a winter night",
    },
    {
      src: "/images/gallery/honeymoon-anniversary-setup.webp",
      alt: "A couple at a table decorated with hearts and a Happy Anniversary banner, mountains behind them",
    },
    {
      src: "/images/gallery/honeymoon-solang-skiing.webp",
      alt: "A couple in ski suits on skis at a snowy slope busy with visitors",
    },
    {
      src: "/images/gallery/shimla-snow-sunset.webp",
      alt: "Shimla's hillside skyline lit by the evening sun",
    },
    {
      src: "/images/gallery/shimla-snow-rooftops.webp",
      alt: "Rooftops along Shimla's Mall, stepped down the ridge",
    },
    {
      src: "/images/gallery/kufri-meadow.webp",
      alt: "The open meadow at Kufri, ringed by deodar forest under a clear sky",
    },
    {
      src: "/images/gallery/beas-river-manali.webp",
      alt: "The Beas river rushing over boulders at Nehru Kund near Manali",
    },
    {
      src: "/images/gallery/hadimba-devi-temple.webp",
      alt: "The pagoda-roofed wooden Hadimba Devi Temple among deodar trees in Manali",
    },
    {
      src: "/images/gallery/old-manali-riverside.webp",
      alt: "A lane in Old Manali running beside the river at dusk, below forested slopes",
    },
    {
      src: "/images/gallery/solang-valley-snow.webp",
      alt: "Snow-covered slopes and peaks above Solang Valley",
    },
  ],

  facts: [
    { icon: "clock", label: "Duration", value: "5N / 6D" },
    { icon: "pin", label: "Start & End", value: "Delhi or Chandigarh" },
    { icon: "heart", label: "Trip Type", value: "Honeymoon · Private" },
    { icon: "car", label: "Transport", value: "Private vehicle with driver" },
    { icon: "bed", label: "Stays", value: "2 nights Shimla + 3 nights Manali" },
  ],

  includedStrip: [
    { icon: "car", label: "Private Vehicle" },
    { icon: "bed", label: "Hotels" },
    { icon: "utensils", label: "Breakfast & Dinner" },
    { icon: "compass", label: "Sightseeing" },
    { icon: "heart", label: "Honeymoon Special" },
  ],

  trust: [
    "Private vehicle from pickup to drop, fuel, tolls and parking included",
    "Breakfast and dinner every day",
    "Decorated room, cake and a candlelight dinner in Manali",
  ],

  about: {
    heading: "About this honeymoon trip",
    intro:
      "Six days for two in Himachal's best-loved hill towns: two nights in Shimla and three in Manali, with a private vehicle from pickup to drop and a special honeymoon evening on your last night in Manali. It runs as a round trip from Delhi or Chandigarh.",
    more: [
      "Shimla comes first. You are picked up in Delhi or Chandigarh and driven up through the Himalayan foothills, arriving in time for a walk along Mall Road and The Ridge if the day allows. The next day covers Kufri, Green Valley, the Himalayan Nature Park, Jakhoo Temple, The Ridge, Mall Road and Christ Church.",
      "Day three is a drive through Bilaspur and Mandi, past the Pandoh Dam viewpoint and along the Beas into the Kullu Valley, with a stop at a Kullu shawl factory or handicraft outlet if time permits. Manali gets two full days: Hadimba Devi Temple, Old Manali, Vashisht, the Tibetan Monastery, Van Vihar and Mall Road on one, and Solang Valley with its snow point and adventure activities on the other.",
      "That last evening in Manali is the honeymoon celebration: a beautifully decorated room, a celebration cake, almond milk and a romantic candlelight dinner. Choose from four hotel categories, Deluxe to Luxury, and pay one package rate per couple that covers the stays, breakfast and dinner, and the vehicle.",
    ],
  },

  highlights: [
    "A romantic evening walk around Mall Road and The Ridge in Shimla",
    "Kufri's mountain views, with optional activities at Kufri Fun World",
    "Green Valley, the Himalayan Nature Park and the hilltop Jakhoo Temple",
    "Christ Church and Shimla's colonial-era architecture",
    "A scenic drive through Bilaspur and Mandi, with a Pandoh Dam photo stop",
    "Views along the Beas river and a Kullu shawl factory visit",
    "Hadimba Devi Temple in its deodar forest, and the nearby Ghatotkacha Temple",
    "The lanes and cafés of Old Manali, Vashisht Temple and its hot springs",
    "The Tibetan Monastery, a walk through Van Vihar and Manali's Mall Road",
    "A full day at Solang Valley, with seasonal snow at the snow point",
    "A decorated room, celebration cake, almond milk and a candlelight dinner",
  ],

  /** The PDF gives no weather guidance, and the weather block is hidden site-wide. */
  months: [],

  places: [
    { name: "Mall Road, Shimla", text: "Cafés, local markets and shopping", src: "/images/gallery/shimla-snow-rooftops.webp" },
    { name: "The Ridge", text: "Panoramic views over Shimla", src: "/images/gallery/shimla-snow-sunset.webp" },
    { name: "Christ Church", text: "Iconic colonial-era architecture", src: "/images/packages/himachal-shimla-manali.webp" },
    { name: "Kufri", text: "Mountain views and peaceful surroundings", src: "/images/gallery/kufri-meadow.webp" },
    { name: "Jakhoo Temple", text: "The famous hilltop temple" },
    { name: "Pandoh Dam", text: "A photo stop on the road to Manali" },
    { name: "Hadimba Devi Temple", text: "A wooden temple among deodar forests", src: "/images/gallery/hadimba-devi-temple.webp" },
    { name: "Old Manali", text: "Charming lanes, cafés and mountain views", src: "/images/gallery/old-manali-riverside.webp" },
    { name: "Vashisht", text: "The traditional temple and hot springs" },
    { name: "Solang Valley", text: "Snow, views and adventure activities", src: "/images/gallery/solang-valley-snow.webp" },
  ],

  altitude: {
    title: "Good to know before you travel",
    points: [
      "Some stops depend on the day: Jakhoo Temple is subject to time and accessibility, the Pandoh Dam stop to route and time, and the snow point at Solang to weather and road access.",
      "Activities at Kufri Fun World, the Club House and Solang Valley — ropeway, skiing and other snow activities — are optional and paid for separately on the spot.",
      "Room heaters, laundry and any extra costs from weather, road closures or itinerary changes are not covered by the package.",
    ],
    note: "General guidance only — confirm the details that matter to you when you enquire.",
  },

  itineraryPdf: "",

  days: [
    {
      n: 1,
      title: "Delhi / Chandigarh → Shimla",
      summary: "A scenic beginning to your romantic getaway.",
      details: [
        "Pickup from Delhi or Chandigarh in a private vehicle",
        "Begin your journey towards Shimla through the Himalayan foothills",
        "Enjoy scenic mountain views, with refreshment stops along the way",
        "On arrival, check in at your hotel",
        "Spend the evening relaxing together, or take a romantic walk around Mall Road and The Ridge, subject to arrival time",
        "Dinner and overnight stay in Shimla",
      ],
      drive: "Delhi 7h 16m · Chandigarh 3h 22m",
      distance: "Delhi 400 km · Chandigarh 114 km",
      stay: "Shimla",
      meals: "Dinner",
      media: [
        {
          src: "/images/gallery/honeymoon-couple-snow.webp",
          alt: "A man lifting his partner for a kiss among snow-laden pine trees",
        },
        {
          src: "/images/gallery/shimla-snow-sunset.webp",
          alt: "Shimla's hillside skyline lit by the evening sun",
        },
      ],
    },
    {
      n: 2,
      title: "Shimla local sightseeing & Kufri",
      summary: "Explore the beauty of Shimla together.",
      details: [
        "After breakfast, set out to explore Shimla and its nearby attractions",
        "Kufri — enjoy beautiful mountain views and the peaceful surroundings",
        "Kufri Fun World — optional activities and adventure experiences",
        "Green Valley — a photography stop surrounded by pine-covered hills",
        "Himalayan Nature Park — explore the natural surroundings and wildlife",
        "Jakhoo Temple — visit the famous hilltop temple (subject to time and accessibility)",
        "The Ridge — enjoy panoramic views and spend some relaxed time together",
        "Mall Road — explore cafés, local markets and shopping spots",
        "Christ Church — admire the iconic colonial-era architecture",
        "Return to the hotel in the evening for dinner and a cosy overnight stay",
      ],
      drive: "1h 28m",
      distance: "28 km round trip",
      stay: "Shimla",
      meals: "Breakfast, Dinner",
    },
    {
      n: 3,
      title: "Shimla → Manali",
      summary: "A romantic drive through the Kullu Valley.",
      details: [
        "Enjoy breakfast at the hotel, then check out and begin the scenic journey towards Manali",
        "Drive through Bilaspur and Mandi, enjoying beautiful mountain landscapes",
        "Stop at the Pandoh Dam viewpoint for photographs, subject to route and time",
        "Enjoy scenic views along the Beas river",
        "Explore a Kullu shawl factory or local handicraft outlet, if time permits",
        "Continue to Manali and check in at your hotel",
        "Spend the evening at leisure, enjoying the mountain atmosphere",
        "Dinner and overnight stay in Manali",
      ],
      drive: "6h 28m",
      distance: "236 km",
      stay: "Manali",
      meals: "Breakfast, Dinner",
    },
    {
      n: 4,
      title: "Manali local sightseeing",
      summary: "Discover the charm of Manali.",
      details: [
        "After breakfast, set out for a full day of local sightseeing",
        "Hadimba Devi Temple — the beautiful wooden temple surrounded by deodar forests",
        "Ghatotkacha Temple — a peaceful temple near Hadimba Temple",
        "Old Manali — charming lanes, cafés and beautiful mountain surroundings",
        "Club House — the riverside recreational area, with optional activities",
        "Vashisht Temple & Hot Springs — the traditional temple and the village around it",
        "Tibetan Monastery — a peaceful atmosphere and local culture",
        "Van Vihar — a relaxing walk among tall deodar trees",
        "Mall Road — time for shopping and local cafés",
        "Return to the hotel for dinner and overnight stay",
      ],
      drive: "36m",
      distance: "9 km round trip",
      stay: "Manali",
      meals: "Breakfast, Dinner",
    },
    {
      n: 5,
      title: "Solang Valley excursion & honeymoon evening",
      summary: "A day amid the Himalaya, then a candlelight dinner for two.",
      details: [
        "After breakfast, head out to Solang Valley",
        "Solang Valley — breathtaking mountain views and beautiful landscapes",
        "Snow Point — seasonal snow views, depending on weather and road access",
        "Adventure activities — optional ropeway, skiing, snow activities and other seasonal experiences",
        "Photography stops against the Himalayan backdrop",
        "Spend quality time together in the mountain scenery, then return to Manali in the evening",
        "Special honeymoon celebration — a romantic evening with a beautifully decorated room, celebration cake, almond milk and a candlelight dinner",
      ],
      drive: "53m",
      distance: "23 km round trip",
      stay: "Manali",
      meals: "Breakfast, Candlelight dinner",
      /* Only the room matches the honeymoon evening the package includes; the bonfire and anniversary frames stay in the gallery so they are not read as part of it. */
      media: [
        {
          src: "/images/gallery/honeymoon-solang-skiing.webp",
          alt: "A couple in ski suits on skis at a snowy slope busy with visitors",
        },
        {
          src: "/images/gallery/solang-valley-snow.webp",
          alt: "Snow-covered slopes and peaks above Solang Valley",
        },
        {
          src: "/images/gallery/honeymoon-decorated-room.webp",
          alt: "A hotel bed decorated for a honeymoon with rose petals, a heart of petals and red balloons",
        },
      ],
    },
    {
      n: 6,
      title: "Manali → Delhi / Chandigarh drop",
      summary: "Return with beautiful memories.",
      details: [
        "Enjoy breakfast at the hotel, then check out and begin the return journey towards Chandigarh or Delhi",
        "Enjoy scenic views and refreshment stops along the way",
        "Drop at your preferred location — the trip ends with beautiful memories of Shimla and Manali",
      ],
      drive: "Delhi 10h 17m · Chandigarh 5h 50m",
      distance: "Delhi 524 km · Chandigarh 265 km",
      stay: "Trip ends",
      meals: "Breakfast",
    },
  ],

  inclusions: [
    "5 nights' accommodation in the selected hotels",
    "Daily breakfast and dinner",
    "Private vehicle for pickup, transfers and sightseeing as per the itinerary",
    "Delhi / Chandigarh pickup and drop (as per the selected package)",
    "All vehicle fuel, driver allowance, toll taxes and planned parking charges",
    "A one-time honeymoon arrangement on your last evening in Manali: a decorated room, celebration cake, almond milk and a romantic candlelight dinner",
  ],

  exclusions: [
    "Airfare, train tickets or bus tickets",
    "Lunch, snacks and beverages",
    "Entry tickets, guide charges and monument fees",
    "Adventure activities, ropeway, skiing and other optional experiences",
    "Personal expenses, shopping, laundry service, heater etc.",
    "Any additional expenses due to weather conditions, road closures or itinerary changes",
    "Anything not specifically mentioned under the inclusions",
  ],

  pricing: {
    /** Deluxe, Chandigarh to Chandigarh — the lowest cell in the rate table. */
    fromPrice: 25999,
    oldPrice: null,
    offer: "4 hotel categories · Deluxe to Luxury",
    unit: "per couple",
    occupancy: [{ id: "double", label: "Couple (Double Room)", short: "Couple", price: 25999 }],
    gst: "[GST treatment — confirm]",
    booking: "30% advance to book, balance 15 days before departure",
  },

  batchMonths: [],
  batches: [],

  /*
    One table per hotel category rather than per pickup city, so each card
    carries its own hotels in the caption — the PDF's grid has categories as
    columns, and a four-column table does not survive a phone screen. The
    Delhi table in the PDF names no hotels, and is read as the same stays.
  */
  privateRates: {
    basis:
      "One rate per couple, set by the hotel category you choose and where the trip starts — Chandigarh to Chandigarh, or Delhi to Delhi. Every category covers 5 nights, daily breakfast and dinner, the private vehicle and the honeymoon evening; hotels are the ones named or similar.",
    tables: [
      {
        heading: "Deluxe",
        caption: "Shimla: Hotel Marc, Marrigold Greenpark or similar · Manali: Hotel DP Dream, Pink Bud Cottage or similar",
        unit: "per couple",
        rows: [
          { label: "Chandigarh to Chandigarh", price: 25999 },
          { label: "Delhi to Delhi", price: 28999 },
        ],
      },
      {
        heading: "Super Deluxe",
        caption: "Shimla: Hotel Aplin Hilden, The Mariners or similar · Manali: Hotel Magestic Mountains, Hotel Manali Green or similar",
        unit: "per couple",
        rows: [
          { label: "Chandigarh to Chandigarh", price: 28999 },
          { label: "Delhi to Delhi", price: 31999 },
        ],
      },
      {
        heading: "Premium",
        caption: "Shimla: Hotel Crosswinds, Orison, Alpine or similar · Manali: LA Palma Grand, Himalayan Spurge or similar",
        unit: "per couple",
        rows: [
          { label: "Chandigarh to Chandigarh", price: 32999 },
          { label: "Delhi to Delhi", price: 35999 },
        ],
      },
      {
        heading: "Luxury",
        caption: "Shimla: Royal Regency Shimla, Manaw Valley Resort or similar · Manali: Welina Grand, Antilia Valley Resort or similar",
        unit: "per couple",
        rows: [
          { label: "Chandigarh to Chandigarh", price: 39999 },
          { label: "Delhi to Delhi", price: 41999 },
        ],
      },
    ],
  },

  packing: [
    {
      title: "Clothing",
      icon: "shirt",
      items: [
        "Warm layers — a jacket or sweater for the evenings in Shimla and Manali",
        "Thermals, gloves and a woollen cap if you are travelling in the snow months",
        "Comfortable clothes for long drives",
        "Something special for the candlelight dinner",
      ],
    },
    {
      title: "Footwear & Bags",
      icon: "boot",
      items: [
        "Comfortable walking shoes for Mall Road and Old Manali",
        "Waterproof shoes with a good grip for the Solang snow point",
        "A day pack for sightseeing",
      ],
    },
    {
      title: "Documents & Essentials",
      icon: "idcard",
      items: [
        "ID proof — Aadhaar card, driving licence or passport",
        "Cash for entry tickets, activities and personal expenses",
        "Power bank and charger",
        "Sunglasses and sunscreen for the snow",
        "Camera",
      ],
    },
    {
      title: "Medicines & Toiletries",
      icon: "pill",
      items: [
        "Personal prescription medicines",
        "Motion-sickness tablets for the hill roads",
        "Moisturiser and lip balm for the cold, dry air",
        "Basic first-aid kit",
      ],
    },
  ],

  responsible: [
    { icon: "recycle", text: "Avoid single-use plastic — carry a refillable bottle" },
    { icon: "leaf", text: "Leave the snow points and forests as you found them" },
    { icon: "temple", text: "Respect local customs at Hadimba, Jakhoo and Vashisht" },
    { icon: "store", text: "Buy shawls and crafts from local Kullu weavers" },
  ],

  /** The PDF's booking terms. Its bank and UPI details are another business's. */
  paymentPolicy: {
    rows: [
      {
        stage: "Advance",
        amount: "30% of the package cost",
        due: "At the time of booking",
      },
      {
        stage: "Balance",
        amount: "The remaining 70%",
        due: "At least 15 days before trip departure",
      },
    ],
    notes: [
      "Share an ID proof — Aadhaar card, driving licence or passport — to complete the booking.",
      "The booking confirmation receipt is sent on email and WhatsApp.",
      "[Accepted payment modes — confirm]",
      "[Whether GST is included in the package cost — confirm]",
    ],
  },

  /** The PDF links out to its policy rather than printing one. */
  cancellationPolicy: {
    rows: [{ period: "[Cancellation slabs — confirm]", refund: "[Refund — confirm]" }],
    link: "/cancellation-policy",
  },

  faqs: [
    {
      q: "Where does the trip start and end?",
      a: "In Delhi or Chandigarh — you choose when you book. You are picked up there in a private vehicle on Day 1 and dropped back at your preferred location on Day 6. Starting from Delhi costs ₹3,000 more per couple, in every hotel category.",
    },
    {
      q: "How much does it cost?",
      a: "Per couple, Chandigarh to Chandigarh: ₹25,999 Deluxe, ₹28,999 Super Deluxe, ₹32,999 Premium and ₹39,999 Luxury. Delhi to Delhi: ₹28,999, ₹31,999, ₹35,999 and ₹41,999. [Whether GST is included — confirm.]",
    },
    {
      q: "What is included in the honeymoon special?",
      a: "A one-time arrangement on your last evening in Manali (Day 5): a beautifully decorated room, a celebration cake, almond milk and a romantic candlelight dinner.",
    },
    {
      q: "Which hotels will we stay in?",
      a: "Two nights in Shimla and three in Manali, in the category you choose. Deluxe: Hotel Marc or Marrigold Greenpark in Shimla, Hotel DP Dream or Pink Bud Cottage in Manali. Super Deluxe: Hotel Aplin Hilden or The Mariners, then Hotel Magestic Mountains or Hotel Manali Green. Premium: Hotel Crosswinds, Orison or Alpine, then LA Palma Grand or Himalayan Spurge. Luxury: Royal Regency Shimla or Manaw Valley Resort, then Welina Grand or Antilia Valley Resort. Each is the named hotel or similar.",
    },
    {
      q: "Which meals are included?",
      a: "Breakfast and dinner every day: dinner only on Day 1, breakfast and dinner on Days 2 to 5 (Day 5's dinner is the candlelight dinner), and breakfast on Day 6. Lunch, snacks and beverages are not included.",
    },
    {
      q: "Is the vehicle private?",
      a: "Yes. A private vehicle covers the pickup, all transfers and the sightseeing in the itinerary, with fuel, driver allowance, toll taxes and planned parking charges included.",
    },
    {
      q: "Are activities like the ropeway and skiing included?",
      a: "No. Adventure activities, the ropeway, skiing and other optional experiences at Kufri Fun World, the Club House and Solang Valley are paid for separately, as are entry tickets, guide charges and monument fees.",
    },
    {
      q: "Will there be snow at Solang Valley?",
      a: "The snow point is seasonal and depends on weather and road access on the day. Solang's mountain views and photography stops are part of Day 5 either way.",
    },
    {
      q: "How do we book?",
      a: "Get in touch by call, WhatsApp or email for the details. Pay a 30% advance to book, and the rest at least 15 days before departure. Share an ID proof (Aadhaar card, driving licence or passport), and you will receive the booking confirmation receipt on email and WhatsApp.",
    },
    {
      q: "What is the cancellation policy?",
      a: "See our cancellation policy page. [Cancellation slabs specific to this package — confirm.]",
    },
  ],

  relatedTrips: himachalPackagesExcept(["Shimla – Manali Romantic Honeymoon Package"]),

  cta: {
    heading: "Plan Your Honeymoon",
    text: "Tell us your dates, pickup city and hotel category, and we'll confirm the package for the two of you.",
  },

  enquiryConfig: {
    packageName: "Shimla – Manali Honeymoon Package (5N / 6D)",
    sourcePage: "/himachal/shimla-manali-honeymoon-package",
  },
};
