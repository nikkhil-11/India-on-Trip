import type { Trip } from "@/types/trip";
import { spitiPackagesExcept } from "../packages";

/**
 * Spiti Valley Winter Group Trip — 8N / 9D, Delhi to Delhi.
 *
 * Built from the operator's "Winter Wonders of Spiti Valley" itinerary sheet.
 * Everything the sheet states is set here verbatim in substance; everything it
 * is silent on stays a visible bracketed placeholder rather than a guess.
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
 * Day 8 covers both the Kalpa–Shimla drive and the overnight bus on to Delhi,
 * so its figures are the two legs added together. Day 9 is an arrival morning
 * with no drive of its own, so both fields are an em dash.
 *
 * Still unconfirmed by the sheet: monthly temperature and snow levels, the
 * cancellation table, network and ATM detail, the solo-traveller and age
 * policies, and all three reviews.
 */
export const winterSpitiValleyGroupTrip: Trip = {
  title: "Spiti Valley Winter Group Trip",
  slug: "winter-spiti-valley-group-trip",
  destination: "Spiti Valley",
  destinationHref: "/spiti-valley",
  shortName: "Winter Group Trip",
  season: "Winter",
  type: "Group Trip",
  duration: "8N / 9D",

  route: [
    "Delhi",
    "Shimla",
    "Chitkul",
    "Tabo",
    "Kaza",
    "Kalpa",
    "Shimla",
    "Delhi",
  ],
  routeStops: [
    { name: "Delhi", note: "ISBT Kashmiri Gate pickup" },
    { name: "Shimla", note: "Morning arrival" },
    { name: "Chitkul", note: "Last village in the Baspa valley" },
    { name: "Tabo", note: "Reached via Nako" },
    { name: "Kaza", note: "Spiti base — 11,980 ft" },
    { name: "Kalpa", note: "Kinnaur Kailash views" },
    { name: "Shimla", note: "Return halt" },
    { name: "Delhi", note: "Morning drop" },
  ],

  /*
    A group departure sells on the people as much as the places, so the first
    five frames are the operator's own group photographs and the last two are
    the landscape. Each one's location was read off the deck page it sits on,
    since that deck runs one day per page: the Chitkul sign and the mud-brick
    monastery are both on the Day 3 page (Chitkul to Tabo via Nako), Langza is
    Day 5, Chicham is Day 6, and the open-road shot is Day 7, the drive out to
    Kalpa.

    Two group frames were left out, and the reason is not squeamishness — both
    carry a competitor's branding onto our page. One is a group holding a green
    "Go Vacationn Spiti Valley Trip" banner across the middle of the shot. In
    the other, the man standing dead centre wears a Go Vacationn hoodie with
    their phone number and a QR code printed across his back. Neither crops out
    without destroying the photograph.

    These show another operator's travellers. That is the owner's call to make
    and he has made it; it is worth confirming the reseller relationship covers
    their customers' images before the page goes public.
  */
  gallery: [
    {
      src: "/images/gallery/spiti-group-chicham-bridge.svg",
      alt: "The group gathered under the Chicham bridge towers above a snow-filled gorge near Kaza",
    },
    {
      src: "/images/gallery/spiti-group-chitkul-sign.svg",
      alt: "The group at the Chitkul village sign, snow peaks of the Baspa valley rising behind",
    },
    {
      src: "/images/gallery/spiti-group-langza-buddha.svg",
      alt: "The group below the Langza Buddha statue, on the day out to Hikkim, Komic and Langza",
    },
    {
      src: "/images/gallery/spiti-group-tabo-monastery.svg",
      alt: "The group outside the mud-brick monastery walls at Tabo, reached from Chitkul via Nako",
    },
    {
      src: "/images/gallery/spiti-group-spiti-road.svg",
      alt: "The whole group stopped on the open Spiti road as the trip turns back towards Kalpa",
    },
    {
      src: "/images/gallery/spiti-key-monastery-winter.svg",
      alt: "Key Monastery stepped across its hilltop above the snow-covered Spiti valley",
    },
    {
      src: "/images/gallery/spiti-kalpa-kinner-kailash.svg",
      alt: "Snow-covered Kalpa under the Kinner Kailash range",
    },
  ],

  facts: [
    { icon: "clock", label: "Duration", value: "8N / 9D" },
    { icon: "pin", label: "Pickup & Drop", value: "Delhi – Delhi" },
    { icon: "users", label: "Trip Type", value: "Group Trip" },
    { icon: "mountain", label: "Max Altitude", value: "Kaza — 11,980 ft" },
    // { icon: "signal", label: "Grade", value: "Easy to Moderate" },
  ],

  includedStrip: [
    { icon: "compass", label: "Explorations" },
    { icon: "utensils", label: "Meals" },
    { icon: "car", label: "Transfers" },
    { icon: "shield", label: "Permits" },
    { icon: "bed", label: "Stays" },
  ],

  trust: [
    "Verified local trip captain",
    "Small group experiences",
    "On-trip assistance",
  ],

  about: {
    heading: "About Winter Spiti",
    intro:
      "In winter, Spiti Valley becomes a white, silent high-altitude desert. With the summer passes closed, this trip runs Delhi to Delhi along the old Hindustan–Tibet road through Kinnaur — following the Sutlej past apple orchards, deep gorges and temple towns — before climbing into Spiti and settling into Kaza for three nights.",
    more: [
      "It is the quiet season: streams freeze, monasteries such as Key, Dhankar and Tabo sit under fresh snow, and stays keep warm with traditional stoves. Days are often clear and bright, while nights drop far below freezing.",
      "Snowfall can affect roads at short notice, so winter trips need flexible planning, warm layers and time to acclimatise. Taking the Kinnaur route gains height gradually on the way to Kaza — a gentler way into the high valley.",
    ],
  },

  highlights: [
    "Chitkul, the last inhabited village near the Indo-China border",
    "Khab Sangam, where the Spiti and Sutlej rivers meet",
    "The winding Ka Loops up to Nako lake and Nako Monastery",
    "Tabo Monastery, more than 1,000 years old",
    "Dhankar Monastery above the Spiti–Pin confluence, and Lingti waterfall",
    "Hikkim — post a card from the world's highest post office",
    "Komic — eat at the world's highest café",
    "Langza's Buddha statue and fossil-rich terrain",
    "Key Monastery, Kibber village and Chicham, Asia's highest suspension bridge",
    "Kinnaur Kailash views from Kalpa and Suicide Point at Roghi",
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
    { name: "Chitkul", text: "Last village near the Indo-China border" },
    { name: "Khab Sangam", text: "Spiti and Sutlej rivers meet" },
    { name: "Nako", text: "High village beside a small lake" },
    { name: "Gue", text: "Home of the mummy — optional stop" },
    { name: "Tabo", text: "Monastery over 1,000 years old" },
    { name: "Dhankar", text: "Above the Spiti–Pin confluence" },
    { name: "Hikkim", text: "World's highest post office" },
    { name: "Komic", text: "World's highest café" },
    { name: "Langza", text: "Buddha statue and fossil country" },
    { name: "Key", text: "Spiti's iconic hilltop monastery" },
    { name: "Chicham", text: "Asia's highest suspension bridge" },
    { name: "Kibber", text: "Known for snow leopard sightings" },
    { name: "Kalpa", text: "Facing the Kinnaur Kailash range" },
    { name: "Roghi", text: "Suicide Point viewpoint" },
  ],

  altitude: {
    title: "Travelling at high altitude",
    points: [
      "This trip climbs from the Sutlej valley to Kaza at about 11,980 ft (roughly 3,650 m), with the Hikkim, Komic and Langza villages higher still. Winter nights can fall well below freezing.",
      "Climb gradually, drink plenty of water, rest on arrival and avoid alcohol and smoking during the first days. Tell your trip captain straight away about headache, nausea, dizziness or breathlessness — descending is the most reliable treatment for altitude sickness.",
      "If you have a heart, lung or blood-pressure condition, are pregnant, or take regular medication, speak to your doctor before booking.",
    ],
    note: "General guidance only — verify with a medical professional before travel.",
  },

  itineraryPdf: "",

  days: [
    {
      n: 1,
      title: "Delhi — overnight journey to Shimla",
      summary: "Evening assembly in Delhi and an overnight Volvo to the hills.",
      details: [
        "Assemble at the boarding point, ISBT Kashmiri Gate in Delhi, and meet your trip captain and co-travellers",
        "Begin the overnight journey to Shimla in a comfortable semi-sleeper Volvo",
        "Exact boarding details are shared 12–24 hours before departure",
      ],
      drive: "5h 40m",
      distance: "391 km",
      stay: "Overnight journey",
      meals: "No meals",
    },
    {
      n: 2,
      title: "Shimla → Chitkul / Sangla",
      summary:
        "Kufri, Narkanda and Kinnaur Gate on the way to the last village.",
      details: [
        "Arrive in Shimla in the morning and begin the scenic drive toward Chitkul, the last inhabited village near the Indo-China border",
        "Drive through Kufri, Narkanda and Kinnaur Gate, the rock tunnel, with views of snow-covered peaks and the Baspa river",
        "Visit Mathi Temple and Hindustan ka Akhri Dhaba",
        "Reach Chitkul or Sangla by evening",
      ],
      drive: "7h 00m",
      distance: "243 km",
      stay: "Chitkul / Sangla",
      meals: "Dinner",
    },
    {
      n: 3,
      title: "Chitkul → Tabo via Nako",
      summary: "Khab Sangam, the Ka Loops and a thousand-year-old monastery.",
      details: [
        "After breakfast, drive toward Tabo in the Spiti Valley",
        "Stop at Khab Sangam, the confluence of the Spiti and Sutlej rivers",
        "Ascend the winding Ka Loops to Nako village",
        "Visit Nako lake and Nako Monastery, with views of the Trans-Himalayan range",
        "Optional detour to Gue Monastery — home of the mummy — if time allows",
        "Arrive in Tabo by evening and visit the ancient Tabo Monastery, more than 1,000 years old",
      ],
      drive: "5h 30m",
      distance: "211 km",
      stay: "Tabo / Nako",
      meals: "Breakfast, Dinner",
    },
    {
      n: 4,
      title: "Tabo → Kaza via Dhankar",
      summary: "A cliff-top monastery above the Spiti–Pin confluence.",
      details: [
        "Post breakfast, head toward Kaza",
        "En route, visit Dhankar Monastery and Dhankar village, overlooking the Spiti–Pin river confluence",
        "Stop at Lingti waterfall",
        "Reach Kaza by evening",
      ],
      drive: "2h 00m",
      distance: "64 km",
      stay: "Kaza",
      meals: "Breakfast, Dinner",
    },
    {
      n: 5,
      title: "Kaza region — Hikkim, Komic & Langza",
      summary: "The world's highest post office, café and a giant Buddha.",
      details: [
        "After breakfast, explore the world's highest inhabited villages",
        "Send postcards from the world's highest post office at Hikkim",
        "Eat at the world's highest café in Komic",
        "Witness the majestic Buddha statue and fossil-rich terrain at Langza",
        "Return to Kaza by evening",
      ],
      drive: "1h 30m",
      distance: "46 km",
      stay: "Kaza",
      meals: "Breakfast, Dinner",
    },
    {
      n: 6,
      title: "Kaza region — Key Monastery, Kibber & Chicham",
      summary: "Spiti's iconic monastery and Asia's highest bridge.",
      details: [
        "Post breakfast, continue exploring the Kaza region",
        "Visit Key Monastery, dramatically perched on a hilltop",
        "Head to Chicham Bridge, Asia's highest suspension bridge",
        "Explore Kibber village, famous for snow leopard sightings",
        "Return to Kaza by evening",
      ],
      drive: "1h 30m",
      distance: "48 km",
      stay: "Kaza",
      meals: "Breakfast, Dinner",
    },
    {
      n: 7,
      title: "Kaza → Kalpa, and Roghi",
      summary: "Reckong Peo, Suicide Point and the Kinnaur Kailash range.",
      details: [
        "After breakfast, start the return journey toward Kalpa",
        "Stop at Reckong Peo for lunch and local shopping",
        "Visit Suicide Point at Roghi for the views",
        "If time permits, walk up to Kalpa Monastery and temple, with the Kinnaur Kailash range in sight",
      ],
      drive: "6h 30m",
      distance: "232 km",
      stay: "Kalpa",
      meals: "Breakfast, Dinner",
    },
    {
      n: 8,
      title: "Kalpa → Shimla — overnight to Delhi",
      summary: "A last morning under Kinnaur Kailash, then the road home.",
      details: [
        "Wake to a scenic morning with views of the snow-capped Kinnaur Kailash",
        "Post breakfast, check out and begin the drive to Shimla, with a lunch halt en route",
        "Start the overnight return journey to Delhi",
      ],
      drive: "11h 50m",
      distance: "610 km",
      stay: "Overnight journey",
      meals: "Breakfast",
    },
    {
      n: 9,
      title: "Arrival in Delhi",
      summary: "Morning arrival and the end of the trip.",
      details: [
        "Arrive in Delhi by morning",
        "The trip ends with beautiful memories of the Spiti and Kinnaur valleys",
      ],
      drive: "—",
      distance: "—",
      stay: "Trip ends",
      meals: "No meals",
    },
  ],

  inclusions: [
    "Transport from Delhi to Shimla and return",
    "Sharing-based accommodation through the trip",
    "Breakfast and dinner — from dinner on Day 2 to breakfast on Day 8",
    "SUV or tempo traveller for transfers and sightseeing as per the itinerary",
    "All Inner Line Permits",
    "Safety equipment — first aid, medical kit and oxygen cylinders",
    "An experienced guide through the trip",
  ],

  exclusions: [
    "Any specific component not mentioned in the inclusions",
    "5% GST (service tax)",
    "Food and beverages such as alcoholic drinks, mineral water and meals or lunch on the highway",
    "Any personal expenses",
  ],

  pricing: {
    fromPrice: 17999,
    oldPrice: null,
    offer: "Christmas & New Year departures priced separately",
    /**
     * Two tiers in the operator's sheet. Regular Delhi-to-Delhi batches sell
     * triple (₹17,999) and dual (₹18,999); the Christmas and New Year tier is
     * priced separately and is quoted on enquiry.
     *
     * The operator's festive tier also lists a quad rate, but quad sharing is
     * not offered on this site, so no quad row appears here. Rows read largest
     * party first; `defaultOccupancy` still skips any row carrying a `note`,
     * so the pre-selected option is one every departure actually sells.
     */
    occupancy: [
      { id: "triple", label: "Triple Sharing", short: "Triple", price: 17999 },
      { id: "double", label: "Dual Sharing", short: "Dual", price: 18999 },
    ],
    gst: "5% GST extra",
    booking: "₹5,000 per person",
    note: "Christmas & New Year departures are priced separately — triple ₹18,999 and dual ₹19,999 per person. [Confirm which departure dates fall in this tier.]",
  },

  batchMonths: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],

  /**
   * The operator's published winter calendar. Departures that had already left
   * before this list was compiled are not carried over — a live booking page
   * should not offer a seat on a bus that has gone.
   */
  batches: [
    {
      id: "nov-28",
      month: "Nov",
      start: "28 Nov 2026",
      end: "06 Dec 2026",
      status: "Available",
      prices: null,
    },

    {
      id: "dec-05",
      month: "Dec",
      start: "05 Dec 2026",
      end: "13 Dec 2026",
      status: "Available",
      prices: null,
    },
    {
      id: "dec-12",
      month: "Dec",
      start: "12 Dec 2026",
      end: "20 Dec 2026",
      status: "Available",
      prices: null,
    },
    {
      id: "dec-19",
      month: "Dec",
      start: "19 Dec 2026",
      end: "27 Dec 2026",
      status: "Available",
      prices: null,
    },
    {
      id: "dec-22",
      month: "Dec",
      start: "22 Dec 2026",
      end: "30 Dec 2026",
      status: "Available",
      prices: null,
    },
    {
      id: "dec-26",
      month: "Dec",
      start: "26 Dec 2026",
      end: "03 Jan 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "jan-02",
      month: "Jan",
      start: "02 Jan 2027",
      end: "10 Jan 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jan-09",
      month: "Jan",
      start: "09 Jan 2027",
      end: "17 Jan 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jan-16",
      month: "Jan",
      start: "16 Jan 2027",
      end: "24 Jan 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jan-23",
      month: "Jan",
      start: "23 Jan 2027",
      end: "31 Jan 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jan-30",
      month: "Jan",
      start: "30 Jan 2027",
      end: "07 Feb 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "feb-06",
      month: "Feb",
      start: "06 Feb 2027",
      end: "14 Feb 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "feb-13",
      month: "Feb",
      start: "13 Feb 2027",
      end: "21 Feb 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "feb-20",
      month: "Feb",
      start: "20 Feb 2027",
      end: "28 Feb 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "feb-27",
      month: "Feb",
      start: "27 Feb 2027",
      end: "07 Mar 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "mar-06",
      month: "Mar",
      start: "06 Mar 2027",
      end: "14 Mar 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "mar-13",
      month: "Mar",
      start: "13 Mar 2027",
      end: "21 Mar 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "mar-20",
      month: "Mar",
      start: "20 Mar 2027",
      end: "28 Mar 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "mar-27",
      month: "Mar",
      start: "27 Mar 2027",
      end: "04 Apr 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "apr-03",
      month: "Apr",
      start: "03 Apr 2027",
      end: "11 Apr 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "apr-10",
      month: "Apr",
      start: "10 Apr 2027",
      end: "18 Apr 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "apr-17",
      month: "Apr",
      start: "17 Apr 2027",
      end: "25 Apr 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "apr-24",
      month: "Apr",
      start: "24 Apr 2027",
      end: "02 May 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "may-01",
      month: "May",
      start: "01 May 2027",
      end: "09 May 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "may-08",
      month: "May",
      start: "08 May 2027",
      end: "16 May 2027",
      status: "Available",
      prices: null,
    },
  ],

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
    {
      icon: "recycle",
      text: "Avoid single-use plastic — carry a refillable bottle",
    },
    {
      icon: "temple",
      text: "Respect local traditions and monastery etiquette",
    },
    { icon: "store", text: "Support local homestays, cafés and artisans" },
    { icon: "leaf", text: "Leave no trace — protect a fragile environment" },
    {
      icon: "mountain",
      text: "Acclimatise and travel responsibly at altitude",
    },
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
      q: "Are permits required?",
      a: "Yes, and all Inner Line Permits are included in the trip cost — you do not need to arrange them separately. Carry an original government photo ID, as permits are issued against it.",
    },
    {
      q: "Which meals are included?",
      a: "Breakfast and dinner, running from dinner on Day 2 through to breakfast on Day 8. Lunches, highway meals, mineral water and any drinks are not included.",
    },
    {
      q: "How do I book, and what do I pay up front?",
      a: "Pay ₹5,000 per person to reserve your seat, with the remaining amount due at least 15 days before departure. You will need to share an ID proof — Aadhaar card, driving licence or passport — and you will receive a booking confirmation receipt.",
    },
    {
      q: "I'm travelling from outside Delhi — when should I arrive?",
      a: "Book trains or flights that reach Delhi no later than 5 pm on the trip start day. For the return, book services leaving Delhi after 2 pm on the final day, as the bus arrives in the morning.",
    },
    {
      q: "What happens if roads are closed or the weather turns?",
      a: "Weather, road conditions and the physical condition of the group can all force a change of plan. The schedule may be adjusted in the interest of safety, comfort and general well-being, and the itinerary should be read as the intended plan rather than a guarantee.",
    },
    {
      q: "What is Acute Mountain Sickness?",
      a: "AMS is the body's reaction to lower oxygen at high altitude. Common signs are headache, nausea, tiredness, dizziness and poor sleep. Climbing gradually and staying hydrated help; if symptoms get worse, rest and descend, and seek medical help. Oxygen cylinders and a medical kit travel with the group.",
    },
    {
      q: "Will mobile networks work?",
      a: "Coverage is limited; expect no signal on long stretches, while larger places such as Kaza usually have some connectivity on selected networks. [Confirm which networks work.]",
    },
    {
      q: "Are ATMs available?",
      a: "Only a few ATMs exist in the valley and they can be unreliable in winter; carry enough cash. [Confirm.]",
    },
    { q: "Is the trip suitable for solo female travellers?", a: "[Confirm.]" },
    { q: "Is there an age limit?", a: "[Confirm.]" },
    {
      q: "Which month is best for visiting Spiti?",
      a: "Departures run from late November through to May. For deep snow, December to February; November, March and April are usually milder with fewer road disruptions.",
    },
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

  relatedTrips: spitiPackagesExcept([
    "Spiti Valley Winter Group Trip",
    "Spiti Valley 4x4 Summer Self-Drive Expedition",
  ]),

  cta: {
    heading: "Ready for Spiti in Winter?",
    text: "Let's plan your next Himalayan adventure.",
  },

  enquiryConfig: {
    packageName: "Spiti Valley Winter Group Trip",
    sourcePage: "/spiti-valley/winter-spiti-valley-group-trip",
  },
};
