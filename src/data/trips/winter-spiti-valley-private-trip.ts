import type { Trip } from "@/types/trip";
import { spitiPackagesExcept } from "../packages";

/**
 * Spiti Valley Winter Private Customized Trip — 7N / 8D, ex-Delhi or Chandigarh.
 *
 * Built from the operator's "Customize Winter Trip — Spiti Valley" sheet.
 * Sold privately, so there are no fixed departures: `batches` is empty and
 * `privateRates` carries the group-size pricing the page shows instead.
 *
 * Drive times and distances come from Google Maps, read on 2 Dec 2026 in
 * Driving mode, from the route it ranks fastest, taking the lower bound where
 * Maps gives a range, with 30 minutes then taken off each drive time at the
 * owner's instruction.
 *
 * Queried with departure set to Tue 15 Jun 2027, not the live date. Asked for a
 * winter departure Maps refuses the Spiti roads and reroutes the long way round
 * — Tabo to Kaza comes back as 624 km against a real 64 — so a summer departure
 * is the only way to get the actual road out of it. Distances are the physical
 * road either way; the times are clear-road summer estimates, so a winter run
 * takes considerably longer than the figure shown.
 *
 * Multi-stop days were measured in chained segments and summed, because Maps
 * caps a route at three stops once a departure time is set.
 *
 * Distances now come from Maps rather than the sheet, and several differ a long
 * way from it: Day 1 was Delhi 410 / Chandigarh 180 against 459 / 173, Day 2 was
 * 180 against 206, Day 3 was 210 against 188, Day 5 was 50 against 94, Day 7 was
 * 230 against 222, Day 8 was Delhi 350 / Chandigarh 110 against 388 / 111. The
 * Day 5 gap is the largest and is worth putting to the operator.
 *
 * Still unconfirmed by the sheet: monthly temperature and snow levels, the
 * cancellation table, network and ATM detail, the age policy, and all three
 * reviews.
 */
export const winterSpitiValleyPrivateTrip: Trip = {
  title: "Spiti Valley Winter Private Customized Trip",
  slug: "winter-spiti-valley-private-trip",
  destination: "Spiti Valley",
  destinationHref: "/spiti-valley",
  shortName: "Private Customized Trip",
  season: "Winter",
  /** Reads as a noun phrase: the SEO description interpolates it directly. */
  type: "Private Trip",
  duration: "7N / 8D",

  route: ["Delhi / Chandigarh", "Narkanda", "Sangla", "Tabo", "Kaza", "Kalpa", "Shimla", "Delhi / Chandigarh"],
  routeStops: [
    { name: "Delhi / Chandigarh", note: "Pickup — your choice of city" },
    { name: "Narkanda", note: "Via Shimla and Kufri" },
    { name: "Sangla", note: "Baspa valley, Chitkul day visit" },
    { name: "Tabo", note: "Via Khab bridge and Nako" },
    { name: "Kaza", note: "Base for the high villages" },
    { name: "Kalpa", note: "Kinner Kailash views" },
    { name: "Shimla", note: "Return halt" },
    { name: "Delhi / Chandigarh", note: "Drop" },
  ],

  /*
    Six of these are the operator's own winter photographs, lifted from the
    private-trip deck. Which place each one shows was read off the page it sits
    on rather than guessed: the deck runs one day per page, so the picture on
    the Day 3 page is Nako and the one on the Day 6 page is Kalpa. That check
    mattered — the Nako courtyard reads like Tabo until you see which day it
    illustrates.

    Chicham is the exception: the deck's own bridge shot is only 578px wide, so
    the slot keeps the sharper 1024px frame already on disk from the self-drive
    deck. It is the same bridge on the same route.

    Left out on purpose: every frame carrying Go Vacationn's banner, logo, office
    or UPI QR, the Google reviews from named individuals (see the source-doc
    note), and the group photographs — those show other operators' customers,
    whose faces are not ours to publish.

    Sizes are the deck's own, 578–1080px wide, under the 1600 x 1200 gallery
    spec. They are not padded out; `next/image` would not upscale them anyway.
  */
  gallery: [
    {
      src: "/images/gallery/spiti-narkanda-road-snow.svg",
      alt: "A snow-covered mountain road running past hillside houses on the climb to Narkanda",
    },
    {
      src: "/images/gallery/spiti-chitkul-baspa-snow.svg",
      alt: "Dawn light burning red on the peaks above Chitkul in the snow-covered Baspa valley",
    },
    {
      src: "/images/gallery/spiti-nako-village-monastery.svg",
      alt: "The snow-covered monastery courtyard and stupa at Nako, ringed by Trans-Himalayan slopes",
    },
    {
      src: "/images/gallery/spiti-frozen-river-tabo.svg",
      alt: "The frozen Spiti river winding across a snow-covered valley floor below Tabo",
    },
    {
      src: "/images/gallery/spiti-key-monastery-snowfall.svg",
      alt: "Key Monastery stacked on its hilltop, half lost in falling snow",
    },
    {
      src: "/images/gallery/spiti-chicham-bridge-winter.svg",
      alt: "Chicham bridge spanning the snow-covered gorge above Kaza",
    },
    {
      src: "/images/gallery/spiti-kalpa-kinner-kailash.svg",
      alt: "Snow-covered Kalpa under the Kinner Kailash range",
    },
  ],

  facts: [
    { icon: "clock", label: "Duration", value: "7N / 8D" },
    { icon: "pin", label: "Pickup & Drop", value: "Delhi or Chandigarh" },
    { icon: "user", label: "Trip Type", value: "Private Trip" },
    { icon: "car", label: "Vehicle", value: "Private SUV" },
    { icon: "bed", label: "Stays", value: "Double sharing" },
  ],

  includedStrip: [
    { icon: "compass", label: "Explorations" },
    { icon: "utensils", label: "Meals" },
    { icon: "car", label: "Private SUV" },
    { icon: "shield", label: "Permits" },
    { icon: "bed", label: "Stays" },
  ],

  trust: ["Your own vehicle and driver", "Dates and pace of your choosing", "On-trip assistance"],

  about: {
    heading: "About the private winter trip",
    intro:
      "The same winter Spiti route as our group departures, run privately for you alone: your own SUV, your own driver, and dates you pick rather than a fixed calendar. Eight days from Delhi or Chandigarh, climbing the old Hindustan–Tibet road through Kinnaur and into the frozen Spiti Valley.",
    more: [
      "The route gains height gradually — Narkanda, then the Baspa valley at Sangla and Chitkul, then over Khab and Nako into Spiti itself — which is the gentler way to reach Kaza in winter. A full day at Kaza covers the high villages and monasteries without rushing.",
      "Because the trip is private, the pace is yours: longer at Tabo, an extra hour at Chicham, a slower morning in Kalpa. Snow can still close roads at short notice, so the plan stays flexible and the schedule may shift for safety.",
    ],
  },

  highlights: [
    "Shimla, Kufri and the apple-orchard country around Narkanda",
    "Chitkul, the last inhabited village near the Indo-Tibet border",
    "The Baspa river and Rakcham views in the Sangla valley",
    "Khab bridge, where the Sutlej and Spiti rivers meet",
    "Nako lake and the ancient Nako Monastery",
    "Tabo Monastery, over 1,000 years old — the \"Ajanta of the Himalayas\"",
    "Dhankar Monastery on its cliff, and the hidden Lingti waterfall",
    "Langza's giant Buddha statue and fossil valley",
    "Komic, the world's highest village on a motorable road, and Hikkim's post office",
    "Key Monastery and Chicham, Asia's highest suspension bridge",
    "Kinner Kailash, Suicide Point and Roghi village from Kalpa",
  ],

  months: [
    {
      name: "November",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Early winter — crisp, clear days and the first snow on the higher slopes.",
    },
    {
      name: "December",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Deep winter sets in; streams start to freeze and villages turn white.",
    },
    {
      name: "January",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Usually the coldest month — heavy snow and the classic white Spiti.",
    },
    {
      name: "February",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Snow-covered landscapes with slightly longer, brighter days.",
    },
  ],

  places: [
    { name: "Narkanda", text: "Apple orchards and snow-lined ridges" },
    { name: "Chitkul", text: "Last village near the Indo-Tibet border" },
    { name: "Rakcham", text: "Baspa valley views on the way to Chitkul" },
    { name: "Khab", text: "Sutlej and Spiti rivers meet" },
    { name: "Nako", text: "High village beside a small lake" },
    { name: "Tabo", text: "The Ajanta of the Himalayas" },
    { name: "Dhankar", text: "Monastery on a cliff edge" },
    { name: "Lingti", text: "A hidden waterfall near Kaza" },
    { name: "Langza", text: "Giant Buddha and fossil valley" },
    { name: "Komic", text: "World's highest motorable village" },
    { name: "Hikkim", text: "World's highest post office" },
    { name: "Key", text: "Spiti's iconic hilltop monastery" },
    { name: "Chicham", text: "Asia's highest suspension bridge" },
    { name: "Kalpa", text: "Apple orchards facing Kinner Kailash" },
  ],

  altitude: {
    title: "Travelling at high altitude",
    points: [
      "The route climbs steadily from the Sutlej valley into Spiti, and the Day 5 villages — Komic, among the world's highest reachable by road, along with Hikkim and Langza — sit higher than Kaza itself. Winter nights fall well below freezing.",
      "Climb gradually, drink plenty of water, rest on arrival and avoid alcohol and smoking during the first days. Tell your driver or guide straight away about headache, nausea, dizziness or breathlessness — descending is the most reliable treatment for altitude sickness.",
      "If you have a heart, lung or blood-pressure condition, are pregnant, or take regular medication, speak to your doctor before booking.",
    ],
    note: "General guidance only — verify with a medical professional before travel.",
  },

  itineraryPdf: "",

  days: [
    {
      n: 1,
      title: "Delhi / Chandigarh → Narkanda via Shimla & Kufri",
      summary: "Into the hills past Shimla and the snow-lined roads of Kufri.",
      details: [
        "Your journey begins from Delhi or Chandigarh, driving through scenic mountain roads toward Narkanda",
        "Pass the hill station of Shimla and the snow-lined roads of Kufri, known for its valleys and pine forests",
        "Reach Narkanda by evening and check in to your hotel",
        "Sightseeing along the way: Shimla, Kufri, the Narkanda hills and apple orchards",
      ],
      drive: "Delhi 7h 50m · Chandigarh 4h 10m",
      distance: "Delhi 459 km · Chandigarh 173 km",
      stay: "Narkanda",
      meals: "Dinner",
    },
    {
      n: 2,
      title: "Narkanda → Sangla, visiting Chitkul",
      summary: "The Baspa valley and India's last village before the border.",
      details: [
        "After breakfast, continue toward the Sangla valley, one of Himachal's most beautiful regions",
        "On arrival, visit Chitkul, the last inhabited village near the Indo-Tibet border",
        "Stroll along the Baspa river and look around the traditional wooden houses",
        "Take in the Rakcham views on the way",
      ],
      drive: "6h 00m",
      distance: "206 km",
      stay: "Sangla",
      meals: "Breakfast, Dinner",
    },
    {
      n: 3,
      title: "Sangla → Tabo via Khab bridge & Nako",
      summary: "Across the river confluence and into the Trans-Himalaya.",
      details: [
        "Today's drive takes you deeper into the Trans-Himalayan region",
        "En route, see the confluence of the Sutlej and Spiti rivers at Khab bridge",
        "Head up to Nako village, perched beside the scenic Nako lake, and visit the ancient Nako Monastery",
        "Continue to Tabo, known as the \"Ajanta of the Himalayas\"",
      ],
      drive: "4h 40m",
      distance: "188 km",
      stay: "Tabo",
      meals: "Breakfast, Dinner",
    },
    {
      n: 4,
      title: "Tabo → Kaza",
      summary: "A thousand-year-old monastery, a cliff-top gompa and a hidden fall.",
      details: [
        "Start the day at the historic Tabo Monastery, over 1,000 years old and a UNESCO World Heritage Site",
        "En route to Kaza, stop at Dhankar Monastery, dramatically perched on a cliff",
        "Visit the hidden Lingti waterfall — a lesser-known but beautiful spot",
        "Reach Kaza, the heart of Spiti Valley, by evening",
      ],
      drive: "2h 00m",
      distance: "64 km",
      stay: "Kaza",
      meals: "Breakfast, Dinner",
    },
    {
      n: 5,
      title: "Kaza local sightseeing",
      summary: "Langza, Komic, Hikkim, Key Monastery and Chicham bridge.",
      details: [
        "A full day exploring high-altitude villages and iconic monasteries",
        "Start with Langza, famous for its giant Buddha statue and fossil valley",
        "Then Komic, the world's highest village connected by a motorable road",
        "And Hikkim, home to the world's highest post office",
        "Later visit the majestic Key Monastery",
        "Finish with a drive to Chicham bridge, Asia's highest suspension bridge",
      ],
      drive: "3h 30m",
      distance: "94 km",
      stay: "Kaza",
      meals: "Breakfast, Dinner",
    },
    {
      n: 6,
      title: "Kaza → Kalpa",
      summary: "The scenic Spiti drive back into apple-orchard country.",
      details: [
        "Begin the return journey with a scenic drive toward Kalpa, known for its apple orchards and views of the Kinner Kailash range",
        "The route offers mountain and river-valley vistas along the Sutlej",
        "A chance to reflect on the wonders of Spiti",
      ],
      drive: "5h 10m",
      distance: "207 km",
      stay: "Kalpa",
      meals: "Breakfast, Dinner",
    },
    {
      n: 7,
      title: "Kalpa → Shimla",
      summary: "Kinner Kailash at sunrise, then Suicide Point and Roghi.",
      details: [
        "In the morning, enjoy a panoramic view of the Kinner Kailash peak from Kalpa",
        "En route to Shimla, stop by Suicide Point for a dramatic cliffside view",
        "Explore the nearby Roghi village, a quaint hamlet known for its charm and apple orchards",
        "Reach Shimla by evening",
      ],
      drive: "6h 00m",
      distance: "222 km",
      stay: "Shimla",
      meals: "Breakfast, Dinner",
    },
    {
      n: 8,
      title: "Shimla → Delhi / Chandigarh drop",
      summary: "A last Himalayan drive and the journey home.",
      details: [
        "After breakfast, begin the drive back to Delhi or Chandigarh",
        "The journey across Himachal's most raw and spiritual landscapes comes to an end",
      ],
      drive: "Delhi 5h 20m · Chandigarh 2h 10m",
      distance: "Delhi 388 km · Chandigarh 111 km",
      stay: "Trip ends",
      meals: "Breakfast",
    },
  ],

  inclusions: [
    "Accommodation for 7 nights / 8 days",
    "Daily tea, 7 breakfasts and 7 dinners at hotels or homestays",
    "All accommodation on a double-sharing basis",
    "Pick-up and drop as per the itinerary, from Delhi or Chandigarh",
    "All transportation on a private basis",
    "Fuel, toll, parking, state taxes and driver charges",
    "Experienced driver and guide assistance",
    "All Inner Line Permits required for restricted areas",
  ],

  exclusions: [
    "Lunch on all days",
    "Heater charges, if required at hotels or homestays",
    "Government service tax (GST) at 5%",
    "Meals not mentioned under the inclusions",
    "Personal expenses — laundry, telephone, minibar, room service and the like",
    "Entry fees for monuments and activities, and camera charges",
    "Costs arising from unforeseen circumstances such as roadblocks, weather or medical emergencies",
    "Anything not specifically mentioned under the inclusions",
  ],

  pricing: {
    fromPrice: 20500,
    oldPrice: null,
    offer: "Your own vehicle, on your own dates",
    /**
     * One row only: every rate in the sheet is quoted on a double-sharing
     * basis, so the occupancy picker has nothing to choose between and the
     * booking panel hides it. Group size drives the price instead — see
     * `privateRates`.
     */
    occupancy: [{ id: "double", label: "Double Sharing", short: "Double", price: 20500 }],
    gst: "5% GST extra",
    booking: "30% of the trip cost",
  },

  batchMonths: [],
  batches: [],

  privateRates: {
    basis: "Per person, on a double-sharing basis, in a private SUV. The rate depends on how many of you travel and which city you start from.",
    tables: [
      {
        heading: "Delhi to Delhi",
        caption: "Private SUV · double sharing",
        rows: [
          { label: "2 people", price: 35500 },
          { label: "4 people", price: 25500 },
          { label: "6 people", price: 22500 },
        ],
      },
      {
        heading: "Chandigarh to Chandigarh",
        caption: "Private SUV · double sharing",
        rows: [
          { label: "2 people", price: 30500 },
          { label: "4 people", price: 22500 },
          { label: "6 people", price: 20500 },
        ],
      },
    ],
    larger: "Travelling with more than 6? Get in touch and we will quote for your group.",
    notes: [
      "If a 4x4 vehicle is needed for any sightseeing because of snow or road conditions, that cost is borne directly by the traveller and is not covered by this package.",
    ],
  },

  packing: [
    {
      title: "Clothing",
      icon: "shirt",
      items: [
        "Thermal wear (2 sets)",
        "Warm jacket rated for sub-zero",
        "Winter t-shirts and warm layers",
        "Woollen cap",
        "Warm gloves",
        "Warm socks (several pairs)",
      ],
    },
    {
      title: "Footwear & Bags",
      icon: "boot",
      items: [
        "Sports or trekking shoes with good grip",
        "Spare pair of warm socks",
        "Backpack",
        "Towel",
      ],
    },
    {
      title: "Documents & Essentials",
      icon: "idcard",
      items: [
        "ID card — Aadhaar, driving licence or passport",
        "Cash — ATMs are limited",
        "Power bank and charger",
        "Sunglasses",
        "Water bottle",
        "Camera",
        "Eatables for the road",
      ],
    },
    {
      title: "Medicines & Toiletries",
      icon: "pill",
      items: [
        "Personal prescription medicines",
        "Basic first-aid kit",
        "Altitude medication only on a doctor's advice",
        "Sunscreen and lip balm",
        "Sanitiser",
        "Moisturiser and cold cream",
      ],
    },
  ],

  responsible: [
    { icon: "recycle", text: "Avoid single-use plastic — carry a refillable bottle" },
    { icon: "temple", text: "Respect local traditions and monastery etiquette" },
    { icon: "store", text: "Support local homestays, cafés and artisans" },
    { icon: "leaf", text: "Leave no trace — protect a fragile environment" },
    { icon: "mountain", text: "Acclimatise and travel responsibly at altitude" },
  ],

  paymentPolicy: {
    rows: [
      {
        stage: "Booking advance",
        amount: "[Placeholder]",
        due: "[On booking — confirm]",
      },
      {
        stage: "Second instalment",
        amount: "[Placeholder]",
        due: "[30 days before departure — confirm]",
      },
      {
        stage: "Balance",
        amount: "[Placeholder]",
        due: "[15 days before departure — confirm]",
      },
    ],
    notes: [
      "[Accepted payment modes — confirm]",
      "[Whether GST and other taxes are included in the quoted cost — confirm]",
      "[The point at which a booking is treated as confirmed — confirm]",
    ],
  },

  cancellationPolicy: {
    rows: [
      { period: "45 days or more before departure", refund: "90% refunded" },
      { period: "30 – 44 days before departure", refund: "75% refunded" },
      { period: "15 – 29 days before departure", refund: "60% refunded" },
      { period: "7 – 14 days before departure", refund: "40% refunded" },
      { period: "Less than 7 days, or no-show", refund: "No refund" },
    ],
    link: "/cancellation-policy",
  },

  faqs: [
    {
      q: "How is a private trip priced?",
      a: "Per person on a double-sharing basis, in a private SUV. The rate depends on your group size and which city you start from — see the pricing table above. GST at 5% is charged on top of the final billing amount. For groups larger than six, get in touch for a quotation.",
    },
    {
      q: "Can I start from Chandigarh instead of Delhi?",
      a: "Yes — pick-up and drop can be either Delhi or Chandigarh, and the itinerary is the same. Chandigarh works out cheaper because the first and last days are much shorter drives: 180 km and 110 km, against 410 km and 350 km from Delhi.",
    },
    {
      q: "When do I pay?",
      a: "30% of the total trip cost is due at the time of booking to confirm your slot, 50% at least 25 days before the start date, and the remaining 20% 7 days before the start date.",
    },
    {
      q: "Which meals are included?",
      a: "Daily tea, 7 breakfasts and 7 dinners at the hotels and homestays. Lunch is not included on any day, and neither are meals beyond those listed in the inclusions.",
    },
    {
      q: "Are permits required?",
      a: "Yes, and all Inner Line Permits for the restricted areas are included. Carry an original government photo ID, as permits are issued against it.",
    },
    {
      q: "What if a 4x4 is needed because of snow?",
      a: "If snow or road conditions mean a 4x4 is required for any sightseeing, that cost is borne directly by the traveller — it is not part of the package price and the vehicle is not provided under it.",
    },
    {
      q: "Can the itinerary be changed?",
      a: "Yes — this is a customised private trip, so the dates and the pace are yours. Weather, road conditions and the group's own condition can also force changes on the ground, and the schedule may be adjusted in the interest of safety and comfort.",
    },
    {
      q: "What is Acute Mountain Sickness?",
      a: "AMS is the body's reaction to lower oxygen at high altitude. Common signs are headache, nausea, tiredness, dizziness and poor sleep. Climbing gradually and staying hydrated help; if symptoms get worse, rest and descend, and seek medical help.",
    },
    {
      q: "Will mobile networks work?",
      a: "Coverage is limited; expect no signal on long stretches, while larger places such as Kaza usually have some connectivity on selected networks. [Confirm which networks work.]",
    },
    {
      q: "Are ATMs available?",
      a: "Only a few ATMs exist in the valley and they can be unreliable in winter; carry enough cash. [Confirm.]",
    },
    { q: "Is there an age limit?", a: "[Confirm.]" },
  ],

  reviews: [
    {
      name: "[Traveller Name]",
      initials: "TN",
      city: "[City]",
      dest: "Winter Spiti Valley",
      text: "[Sample review text — replace with a real traveller review. Nothing on this card is a genuine quote.]",
    },
    {
      name: "[Traveller Name]",
      initials: "TN",
      city: "[City]",
      dest: "Winter Spiti Valley",
      text: "[Sample review text — replace with a real traveller review. Nothing on this card is a genuine quote.]",
    },
    {
      name: "[Traveller Name]",
      initials: "TN",
      city: "[City]",
      dest: "Winter Spiti Valley",
      text: "[Sample review text — replace with a real traveller review. Nothing on this card is a genuine quote.]",
    },
  ],

  relatedTrips: spitiPackagesExcept(["Spiti Valley Winter Private Customized Trip", "Spiti Valley 4x4 Summer Self-Drive Expedition"]),

  cta: {
    heading: "Plan Your Private Spiti Trip",
    text: "Tell us your dates and group size, and we'll build it around you.",
  },

  enquiryConfig: {
    packageName: "Spiti Valley Winter Private Customized Trip",
    sourcePage: "/spiti-valley/winter-spiti-valley-private-trip",
  },
};
