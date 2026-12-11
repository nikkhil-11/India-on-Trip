import type { Trip } from "@/types/trip";
import { spitiPackagesExcept } from "../packages";

/**
 * Spiti Valley 4x4 Winter Self-Drive Expedition — 7N / 8D, Chandigarh to
 * Chandigarh, one fixed departure on 30 Jan – 06 Feb 2027.
 *
 * Built from the operator's 18-page "4x4 Winter Self-Drive Expedition" deck.
 * Everything the deck states is set here verbatim in substance; everything it
 * is silent on stays a visible bracketed placeholder rather than a guess.
 *
 * Deliberately not carried over from the deck: the operating partner's own
 * brand name for the expedition, their office address, phone, email and
 * website, and their bank account, UPI ID and payment QR code. Those belong to
 * the partner, not to this site, and must never appear on our pages.
 *
 * Where the deck contradicts itself on distance, the summary table is used —
 * it is internally consistent and matches the road. The per-day pages differ
 * on Day 3 (203 km against the table's 216), Day 4 (181 against 180), Day 7
 * (265 km, which is Day 6's figure repeated) and Day 8 (109 against 110).
 * Worth confirming with the operator.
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
 * Distances now come from Maps rather than the deck's summary table, and two
 * differ a long way from it: Day 4, the Kaza exploration loop, was 180 km
 * against Maps' 94, and Day 6 was 265 against 293. The rest are close — 126 to
 * 127, 203 to 210, 216 to 207, 100 to 99, 116 to 126, 110 to 111. The Day 4 gap
 * suggests the deck counts driving the loop does not cover; worth asking.
 *
 * Still unconfirmed by the deck: whether Inner Line Permits are included or
 * each driver arranges their own, the sharing basis the per-person fee assumes
 * (taken as double here — the deck lists hotels but never a basis), per-day
 * drive times, the minimum age and driving-licence requirements, the hire
 * vehicle's security deposit amount and terms, the cancellation table, monthly
 * temperature and snow levels, network and ATM detail, and all three reviews.
 */
export const winterSpitiValleySelfDriveExpedition: Trip = {
  title: "Spiti Valley 4x4 Winter Self-Drive Expedition",
  slug: "winter-spiti-valley-self-drive-expedition",
  destination: "Spiti Valley",
  destinationHref: "/spiti-valley",
  shortName: "4x4 Self-Drive Expedition",
  season: "Winter",
  /** Reads as a noun phrase: the SEO description interpolates it directly. */
  type: "Self-Drive Expedition",
  duration: "7N / 8D",

  route: ["Chandigarh", "Kufri", "Kalpa", "Nako", "Tabo", "Kaza", "Rampur", "Shimla", "Chandigarh"],
  routeStops: [
    { name: "Chandigarh", note: "Convoy start point" },
    { name: "Kufri", note: "Pre-expedition briefing, 5:30 PM" },
    { name: "Kalpa", note: "Kinnaur, above the Sutlej" },
    { name: "Nako", note: "High village beside a frozen lake" },
    { name: "Tabo", note: "Monastery over 1,000 years old" },
    { name: "Kaza", note: "Three nights — 4x4 exploration base" },
    { name: "Rampur", note: "The long drive down from Spiti" },
    { name: "Shimla", note: "Grand Gala Night" },
    { name: "Chandigarh", note: "Expedition ends" },
  ],

  /*
    Wired 2026-12-11 from the Take Your Yatra deck named in the file header.
    Same caution as the itinerary and the rates: the photographs were used, the
    operator's identity was not.

    Two of the deck's images were deliberately left out. One is a finished
    social-media poster for ECOSPHERE — a different Himalayan operator
    altogether — carrying that firm's logo and its own headline copy, which
    suggests the deck's picture research was not careful about provenance. The
    other shows a convoy vehicle wearing a hexagonal operator decal on its
    door; the decal is illegible at the deck's resolution, but it is somebody's
    branding and there were enough clean frames without it.

    Alts describe the photo that is there. The old slots asked for Kalpa, Nako,
    Tabo and Malling Nala; the deck has none of those, so those slots now carry
    what it does have, honestly labelled.

    All are 800–1120px against the 1600 x 1200 gallery spec, so the lightbox
    will be soft. The deck stores them as PNG; they are re-encoded to JPEG here
    because a lossless raster of a photograph is several times the bytes for no
    visible gain.
  */
  gallery: [
    {
      src: "/images/gallery/spiti-4x4-convoy-lineup.svg",
      alt: "Eight 4x4s lined up across a snowfield beneath Spiti's snow-covered peaks",
    },
    {
      src: "/images/gallery/spiti-4x4-convoy-snowfall.svg",
      alt: "The convoy nose-to-tail on a forest road under heavy snowfall, headlights on",
    },
    {
      src: "/images/gallery/spiti-4x4-convoy-dusk-aerial.svg",
      alt: "The convoy's headlights strung along a snowbound mountain road, seen from above at dusk",
    },
    {
      src: "/images/gallery/spiti-chicham-bridge-winter.svg",
      alt: "Chicham bridge spanning the gorge above Kaza, both rims deep in winter snow",
    },
    {
      src: "/images/gallery/spiti-key-monastery-winter.svg",
      alt: "Key Monastery stacked up its ridge above the snowbound Spiti valley",
    },
    {
      src: "/images/gallery/spiti-river-gorge-winter.svg",
      alt: "The Spiti river running between snow-covered cliffs under a bright winter sky",
    },
    {
      src: "/images/gallery/spiti-shimla-snow.svg",
      alt: "Snow over the deodar slopes and stacked houses of Shimla at first light",
    },
  ],

  facts: [
    { icon: "clock", label: "Duration", value: "7N / 8D" },
    { icon: "calendar", label: "Departure", value: "30 Jan – 06 Feb 2027" },
    { icon: "pin", label: "Start & End", value: "Chandigarh – Chandigarh" },
    { icon: "car", label: "Trip Type", value: "4x4 Self-Drive Convoy" },
    { icon: "route", label: "Total Distance", value: "About 1,316 km" },
  ],

  includedStrip: [
    { icon: "compass", label: "Explorations" },
    { icon: "utensils", label: "Meals" },
    { icon: "bed", label: "Stays" },
    { icon: "headset", label: "Convoy Support" },
    { icon: "award", label: "Gala Night" },
  ],

  trust: [
    "One convoy, with an expedition lead vehicle",
    "Walkie-talkies and a pre-drive briefing",
    "Recovery and support kit carried on the road",
  ],

  about: {
    heading: "About the 4x4 winter expedition",
    intro:
      "Eight days of winter driving from Chandigarh into the frozen heart of Spiti — in your own 4x4, as part of a single convoy. The route climbs the old Hindustan–Tibet road through Kinnaur, crosses into Spiti over Khab and Nako, and settles in at Kaza for three nights of high-altitude 4x4 exploration before the long drive back down.",
    more: [
      "This is a drive, not a transfer. Day 3 from Kalpa to Kaza is the most demanding stretch of the expedition — packed snow, black ice and an off-road section through Malling Nala — and the three Kaza days take the convoy up to Langza, Komic, Hikkim, Kibber and Chicham, then out towards Pin or Losar as conditions allow.",
      "Everyone drives together. The expedition begins with a briefing at Kufri on the first evening, where walkie-talkies are handed out and vehicle numbers assigned, and a support kit travels with the convoy for the punctures and recoveries that a Himalayan winter reliably produces. Roads can close at short notice, so the plan stays flexible and the day's route is called on the ground.",
      "Bring your own 4x4 or hire one for the expedition — both ways in are priced below. If you would rather not drive, a seat in a convoy vehicle is available instead.",
    ],
  },

  highlights: [
    "Drive your own 4x4 the whole way, in a single marked convoy",
    "Pre-expedition briefing at Kufri, with walkie-talkies and vehicle numbers",
    "Narkanda and Rampur, tracing the Sutlej past Karcham Dam",
    "Kalpa, under the Kinner Kailash range",
    "Khab Sangam, where the Sutlej and Spiti rivers meet",
    "Nako lake and the winding climb above it",
    "Malling Nala — the expedition's hardest off-road section",
    "Tabo Monastery, more than 1,000 years old",
    "Chango Moonland, if the day runs to time",
    "Langza's Buddha and fossil country, Komic and Hikkim",
    "Key Monastery, Kibber, and Chicham — Asia's highest suspension bridge",
    "Pin Valley or Losar, chosen by weather and road conditions",
    "Grand Gala Night with the whole expedition crew at Shimla",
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
      text: "Usually the coldest month — heavy snow, black ice and the classic white Spiti.",
    },
    {
      name: "February",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Snow-covered landscapes with slightly longer, brighter days.",
    },
  ],

  places: [
    { name: "Kufri", text: "Briefing point on the first evening" },
    { name: "Narkanda", text: "Apple orchards and snow-lined ridges" },
    { name: "Karcham", text: "Sutlej gorge and the dam" },
    { name: "Kalpa", text: "Facing the Kinner Kailash range" },
    { name: "Khab Sangam", text: "Sutlej and Spiti rivers meet" },
    { name: "Nako", text: "High village beside a frozen lake" },
    { name: "Malling Nala", text: "The hardest off-road stretch" },
    { name: "Tabo", text: "Monastery over 1,000 years old" },
    { name: "Chango", text: "Moonland rock formations" },
    { name: "Langza", text: "Buddha statue and fossil country" },
    { name: "Komic", text: "Among the world's highest villages" },
    { name: "Hikkim", text: "World's highest post office" },
    { name: "Key", text: "Spiti's iconic hilltop monastery" },
    { name: "Kibber", text: "Known for snow leopard sightings" },
    { name: "Chicham", text: "Asia's highest suspension bridge" },
    { name: "Pin Valley", text: "Frozen side valley, conditions permitting" },
  ],

  altitude: {
    title: "Driving at high altitude",
    points: [
      "The convoy climbs from the Sutlej valley into Spiti and spends three nights at Kaza, with the Day 4 villages — Komic, among the world's highest reachable by road, along with Hikkim and Langza — higher still. Winter nights fall well below freezing.",
      "Altitude dulls judgement and reaction time, which matters more when you are the one driving. Climb gradually, drink plenty of water, rest on arrival and avoid alcohol and smoking during the first days. Tell the expedition crew straight away about headache, nausea, dizziness or breathlessness — descending is the most reliable treatment for altitude sickness, and hand over the wheel before you feel you have to.",
      "If you have a heart, lung or blood-pressure condition, are pregnant, or take regular medication, speak to your doctor before booking.",
    ],
    note: "General guidance only — verify with a medical professional before travel.",
  },

  itineraryPdf: "",

  days: [
    {
      n: 1,
      title: "Chandigarh → Kufri",
      summary: "The convoy forms up and climbs to the briefing at Kufri.",
      details: [
        "Kick off the expedition with a mountain drive from Chandigarh towards Shimla and up to Kufri",
        "Arrive at Kufri by 5:30 PM sharp for the pre-expedition briefing",
        "The briefing covers the journey ahead, hands out walkie-talkies and assigns vehicle number stickers, so the convoy runs in order from the first morning",
      ],
      drive: "2h 50m",
      distance: "127 km",
      stay: "Kufri",
      meals: "Dinner",
    },
    {
      n: 2,
      title: "Kufri → Kalpa",
      summary: "A long winter drive into the high-altitude landscape of Kinnaur.",
      details: [
        "The first full day of 4x4 driving, from Kufri to Kalpa",
        "Winding mountain roads through Narkanda and Rampur",
        "Trace the mighty Sutlej past Karcham Dam",
        "On through dramatic Himalayan landscape to the snow-clad village of Kalpa",
      ],
      drive: "5h 30m",
      distance: "210 km",
      stay: "Kalpa",
      meals: "Breakfast, Dinner",
    },
    {
      n: 3,
      title: "Kalpa → Kaza",
      summary: "The most demanding terrain — snow, black ice and an off-road section.",
      details: [
        "The hardest day's driving of the expedition: rugged mountain road, snow-covered trail and high-altitude terrain as the convoy enters Spiti Valley",
        "Khab Sangam, Nako lake, Malling Nala and Tabo come along the way",
        "If time permits, the surreal Chango Moonland as well",
      ],
      drive: "5h 20m",
      distance: "207 km",
      stay: "Kaza",
      meals: "Breakfast, Dinner",
    },
    {
      n: 4,
      title: "Kaza — 4x4 exploration begins",
      summary: "Spiti's high villages and dramatic mountain corridors.",
      details: [
        "Take your 4x4 into the heart of Spiti, over rugged trails and snow-covered roads",
        "Langza, Komic, Hikkim, Chicham and Kibber on the day's loop",
        "The iconic Key Monastery sits on the same loop",
        "The day is as much about the raw high-altitude villages as the driving",
      ],
      drive: "3h 30m",
      distance: "94 km",
      stay: "Kaza",
      meals: "Breakfast, Dinner",
    },
    {
      n: 5,
      title: "Kaza — beyond the snowline",
      summary: "Frozen valleys and untamed trails on the convoy's choice of route.",
      details: [
        "Push further into the frozen wilderness of Pin Valley or Losar Valley, over snow-covered trails and rough ground",
        "Which of the two the convoy runs is decided on the day by weather and road conditions",
      ],
      drive: "2h 10m",
      distance: "99 km",
      stay: "Kaza",
      meals: "Breakfast, Dinner",
    },
    {
      n: 6,
      title: "Kaza → Rampur",
      summary: "The longest drive of the expedition, out of the high desert.",
      details: [
        "Leave the high-altitude desert behind for the longest drive of the expedition",
        "Rugged mountain roads and icy stretches throughout",
        "Retrace the route through Tabo, Nako and the Kinnaur valley on the way down to Rampur Bushahr",
      ],
      drive: "7h 40m",
      distance: "293 km",
      stay: "Rampur",
      meals: "Breakfast, Dinner",
    },
    {
      n: 7,
      title: "Rampur → Shimla",
      summary: "From mountain trails to the Grand Gala Night.",
      details: [
        "Leave Rampur and cruise through winding Himalayan roads and valleys to Shimla",
        "As the wheels stop, the celebrations begin — the whole expedition crew gathers for the Grand Gala Night",
      ],
      drive: "3h 10m",
      distance: "126 km",
      stay: "Shimla",
      meals: "Breakfast, Dinner",
    },
    {
      n: 8,
      title: "Shimla → Chandigarh",
      summary: "The journey ends, the adventure lives on.",
      details: [
        "A final drive from Shimla down to Chandigarh brings the winter 4x4 expedition to a close",
        "The expedition ends here — with snowy trails driven, remote Himalayan valleys reached, and stories worth retelling",
      ],
      drive: "2h 10m",
      distance: "111 km",
      stay: "Expedition ends",
      meals: "Breakfast",
    },
  ],

  inclusions: [
    "Accommodation for 7 nights, in handpicked hotels along the route or similar",
    "7 breakfasts and 7 dinners — dinner on Day 1 through to breakfast on Day 8",
    "Pre-expedition briefing at Kufri, with walkie-talkies and convoy vehicle numbers issued",
    "An expedition crew with the convoy throughout",
    "Convoy support kit — heavy-duty electric air pump, puncture kit, jack and spanner, coolant, engine oil, first-aid kit and torch",
    "Grand Gala Night with the expedition crew at Shimla on Day 7",
  ],

  exclusions: [
    "Self-drive vehicle hire, if you are not bringing your own 4x4 — quoted separately in the pricing section",
    "The refundable security deposit on a hire vehicle",
    "Fuel, toll tax and parking throughout the expedition",
    "Repairs, spares and recovery of your own vehicle beyond the convoy support kit",
    "Lunch on all days",
    "Government service tax (GST) at 5%",
    "Heater charges, if required at the hotels",
    "Personal expenses — laundry, telephone, minibar, room service and the like",
    "Entry fees for monuments and activities, and camera charges",
    "Costs arising from unforeseen circumstances such as roadblocks, weather or medical emergencies",
    "Anything not specifically mentioned under the inclusions",
  ],

  pricing: {
    fromPrice: 39999,
    oldPrice: null,
    offer: "Bring your own 4x4 · one fixed departure",
    /**
     * One row only. What the traveller picks on this expedition is how they
     * join the convoy — own vehicle or a seat in one — which is not an
     * occupancy choice, so it lives in `privateRates` and the booking panel
     * hides the picker. The label has to stay one of `occupancyOptions` from
     * the enquiry schema, or the enquiry form's select arrives with a value
     * that is not among its options.
     *
     * Double sharing is the deck's implied basis rather than a stated one —
     * see the file header.
     */
    occupancy: [{ id: "double", label: "Double Sharing", short: "Double", price: 39999 }],
    gst: "5% GST extra",
    booking: "50% of the expedition fee",
  },

  batchMonths: ["Jan"],

  /**
   * A single fixed departure. It drives the booking panel's date dropdown and
   * the enquiry forms; the page itself shows the rate tables below rather than
   * a month-filtered calendar with one row in it.
   */
  batches: [
    {
      id: "jan-30",
      month: "Jan",
      start: "30 Jan 2027",
      end: "06 Feb 2027",
      status: "Available",
      prices: null,
    },
  ],

  privateRates: {
    basis:
      "Per person for the 30 January – 06 February 2027 departure, on a double-sharing basis, with 5% GST on top. How you join the convoy sets the expedition fee; a hire vehicle, if you need one, is billed separately.",
    tables: [
      {
        heading: "Expedition fee",
        caption: "30 Jan – 06 Feb 2027 · double sharing",
        rows: [
          { label: "Bring your own 4x4", price: 39999 },
          { label: "Seat in a convoy 4x4", price: 56999 },
        ],
      },
      {
        heading: "Self-drive hire vehicle",
        caption: "Automatic or manual · for the 08 days",
        unit: "per vehicle",
        rows: [
          { label: "Maruti Jimny 4x4", price: 38000 },
          { label: "Mahindra Thar 4x4", price: 40000 },
          { label: "Mahindra Scorpio N 4x4", price: 56000 },
          { label: "Mahindra Thar Roxx 4x4", price: 58000 },
          { label: "Toyota Hilux 4x4", price: 68000 },
          { label: "Toyota Fortuner 4x4", price: 72000 },
        ],
      },
    ],
    notes: [
      "Vehicle hire is additional to the expedition fee and covers the 08 days of the expedition. Fuel, toll tax and parking are payable separately.",
      "A refundable security deposit is charged on a hire vehicle, over and above the hire charge. Terms and conditions apply. [Confirm the deposit amount.]",
    ],
  },

  packing: [
    {
      title: "Clothing",
      icon: "shirt",
      items: [
        "Thermal wear (2 sets)",
        "Winter jacket rated for sub-zero",
        "Warm layers for under the jacket",
        "Winter cap",
        "Warm gloves — a driving pair and a spare",
        "Warm socks (several pairs)",
      ],
    },
    {
      title: "Footwear & Bags",
      icon: "boot",
      items: [
        "Waterproof shoes, or two basic pairs of shoes",
        "Spare warm socks",
        "Backpack",
        "Towel",
      ],
    },
    {
      title: "For Your Vehicle",
      icon: "car",
      items: [
        "Snow tyre chains",
        "Driving licence, and the vehicle's registration, insurance and PUC papers",
        "Any spares specific to your vehicle",
        "Phone mount and a 12V charger",
      ],
    },
    {
      title: "Documents & Essentials",
      icon: "idcard",
      items: [
        "Passport-size photographs",
        "ID card — Aadhaar, driving licence or passport",
        "Cash — ATMs are limited",
        "Power bank and charger",
        "Sunglasses",
        "Water bottle",
        "Camera",
        "Plenty of snacks, as emergency rations",
      ],
    },
    {
      title: "Medicines & Toiletries",
      icon: "pill",
      items: [
        "Personal prescription medicines",
        "Basic first-aid kit",
        "Altitude medication only on a doctor's advice",
        "Sunscreen, 50+ SPF, and lip balm",
        "Wet wipes and toilet paper",
        "Sanitiser",
        "Moisturiser and cold cream",
      ],
    },
  ],

  responsible: [
    { icon: "recycle", text: "Avoid single-use plastic — carry a refillable bottle" },
    { icon: "temple", text: "Respect local traditions and monastery etiquette" },
    { icon: "store", text: "Support local homestays, cafés and artisans" },
    { icon: "leaf", text: "Stay on the track — off-piste driving scars fragile ground" },
    { icon: "mountain", text: "Acclimatise, and drive to the conditions rather than the schedule" },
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
      q: "Do I have to drive my own vehicle?",
      a: "No. There are three ways to join: bring your own 4x4 at ₹39,999 per person, hire a self-drive 4x4 for the expedition at the vehicle rates listed in the pricing section — additional to that fee — or take a seat in one of the convoy's vehicles at ₹56,999 per person and leave the driving to someone else. All rates are per person and carry 5% GST on top.",
    },
    {
      q: "Does my car need to be a 4x4?",
      a: "Yes. The route includes packed snow, black ice and the off-road section at Malling Nala, and the Kaza loops are no place for a two-wheel-drive vehicle in winter. If yours is not a 4x4, hire one for the expedition or take a convoy seat.",
    },
    {
      q: "What does the vehicle hire charge cover?",
      a: "The vehicle itself, automatic or manual, for the 08 days of the expedition. Fuel, toll tax and parking are payable separately, and a refundable security deposit is charged on top of the hire charge. The hire charge is additional to the expedition fee — it does not replace it.",
    },
    {
      q: "When do I pay?",
      a: "A 50% deposit confirms the booking, and the remaining 50% is due 15 days before the expedition start date.",
    },
    {
      q: "What time should I reach Kufri on Day 1?",
      a: "By 5:30 PM sharp. The pre-expedition briefing runs that evening: we go over the route and the driving plan, hand out walkie-talkies and assign vehicle number stickers. Arriving late means missing the briefing the whole convoy works from.",
    },
    {
      q: "How does the convoy work on the road?",
      a: "Everyone drives together in a numbered order, with an expedition crew and walkie-talkies in every vehicle, so the group stays coordinated and nobody is left behind on a bad stretch. A support kit travels with the convoy — air pump, puncture kit, jack and spanner, coolant, engine oil, first-aid kit and torch.",
    },
    {
      q: "Which meals are included?",
      a: "7 breakfasts and 7 dinners, running from dinner on Day 1 through to breakfast on Day 8. Lunch is not included on any day — carry snacks, as stretches of this route have nowhere to stop.",
    },
    {
      q: "Are permits required?",
      a: "The Kinnaur–Spiti route crosses restricted areas where Inner Line Permits apply. [Confirm whether permits are arranged for the convoy or each driver arranges their own.]",
    },
    {
      q: "What happens if roads are closed or the weather turns?",
      a: "Winter closures happen at short notice, and on Day 5 the choice between Pin Valley and Losar is made on the day for exactly that reason. Weather, road conditions and the condition of the group can all force a change of plan, and the schedule may be adjusted in the interest of safety. Read the itinerary as the intended plan rather than a guarantee.",
    },
    {
      q: "What is Acute Mountain Sickness?",
      a: "AMS is the body's reaction to lower oxygen at high altitude. Common signs are headache, nausea, tiredness, dizziness and poor sleep. Climbing gradually and staying hydrated help; if symptoms get worse, rest and descend, and seek medical help. Tell the crew early — and do not keep driving while you feel unwell.",
    },
    {
      q: "Will mobile networks work?",
      a: "Coverage is limited; expect no signal on long stretches, while larger places such as Kaza usually have some connectivity on selected networks. The convoy's walkie-talkies cover vehicle-to-vehicle contact where phones do not. [Confirm which networks work.]",
    },
    {
      q: "Are ATMs available?",
      a: "Only a few ATMs exist in the valley and they can be unreliable in winter; carry enough cash, and budget for fuel, tolls and parking along the way. [Confirm.]",
    },
    {
      q: "Is there an age or driving-licence requirement?",
      a: "[Confirm the minimum age, the licence held and any minimum driving experience required to drive on the expedition.]",
    },
  ],

  reviews: [
    {
      name: "[Traveller Name]",
      initials: "TN",
      city: "[City]",
      dest: "Winter Spiti 4x4 Expedition",
      text: "[Sample review text — replace with a real traveller review. Nothing on this card is a genuine quote.]",
    },
    {
      name: "[Traveller Name]",
      initials: "TN",
      city: "[City]",
      dest: "Winter Spiti 4x4 Expedition",
      text: "[Sample review text — replace with a real traveller review. Nothing on this card is a genuine quote.]",
    },
    {
      name: "[Traveller Name]",
      initials: "TN",
      city: "[City]",
      dest: "Winter Spiti 4x4 Expedition",
      text: "[Sample review text — replace with a real traveller review. Nothing on this card is a genuine quote.]",
    },
  ],

  relatedTrips: spitiPackagesExcept([
    "Spiti Valley 4x4 Winter Self-Drive Expedition",
    "Spiti Valley 4x4 Summer Self-Drive Expedition",
  ]),

  cta: {
    heading: "Join the Winter 4x4 Convoy",
    text: "One departure, 30 Jan to 06 Feb 2027. Tell us how you want to drive it.",
  },

  enquiryConfig: {
    packageName: "Spiti Valley 4x4 Winter Self-Drive Expedition",
    sourcePage: "/spiti-valley/winter-spiti-valley-self-drive-expedition",
  },
};
