import type { Trip } from "@/types/trip";
import { spitiPackagesExcept } from "../packages";

/**
 * Spiti Valley Summer Group Trip — 8N / 9D, Delhi to Delhi.
 *
 * Built from India On Trip's own "Explore Summer Spiti — Land of Monasteries
 * & Mountains" deck (21 pages, supplied 2026-12-26). It is the company's own
 * branding throughout, so no rebranding caveat applies. Everything the deck
 * states is set here in substance. Anything it says nothing about stays a
 * visible bracketed placeholder, not a guess.
 *
 * The full loop: in over Kinnaur (Shimla, Chitkul, Kalpa, Nako, Tabo), out
 * over Kunzum Pass via Chandratal and Manali.
 *
 * Drive times and distances, where they are filled in, are reused from the
 * Winter Group Trip file. That file measured the same legs on Google Maps
 * (2 Dec 2026, summer departure date, minus 30 minutes per drive at the
 * owner's instruction). See its header for the full method.
 *  - Day 1 (Delhi–Shimla), Day 2 (Shimla–Chitkul) and Day 6 (Key, Kibber,
 *    Chicham) are the same legs as Winter Days 1, 2 and 6.
 *  - Day 5 is Winter Day 4 (Tabo–Kaza via Dhankar) plus Winter Day 5 (the
 *    Langza–Komic–Hikkim loop from Kaza), summed as chained segments.
 *  - Days 3, 4, 7 and 8 have never been measured. Chitkul–Kalpa, Kalpa–Tabo,
 *    Kaza–Chandratal and Chandratal–Manali–Delhi are bracketed until they are.
 *
 * What the deck leaves out, so it is bracketed here: monthly temperatures, the
 * cancellation table (the deck only links out to it), network and ATM detail,
 * and the solo-traveller and age policies.
 *
 * Left out on purpose: the deck's bank account, UPI ID and QR code (the
 * /payments page owns those), and its Mohali address, which differs from
 * data/site.ts. That is a business-details question, not an itinerary one.
 */
export const summerSpitiValleyGroupTrip: Trip = {
  title: "Spiti Valley Summer Group Trip",
  slug: "summer-spiti-valley-group-trip",
  destination: "Spiti Valley",
  destinationHref: "/spiti-valley",
  shortName: "Summer Group Trip",
  season: "Summer",
  type: "Group Trip",
  duration: "8N / 9D",

  route: [
    "Delhi",
    "Shimla",
    "Chitkul",
    "Kalpa",
    "Tabo",
    "Kaza",
    "Chandratal",
    "Manali",
    "Delhi",
  ],
  routeStops: [
    { name: "Delhi", note: "Kashmiri Gate pickup" },
    { name: "Shimla", note: "Morning arrival" },
    { name: "Chitkul", note: "Last village in the Baspa valley" },
    { name: "Kalpa", note: "Kinner Kailash views" },
    { name: "Tabo", note: "Reached via Khab Sangam and Nako" },
    { name: "Kaza", note: "Spiti base — 11,980 ft" },
    { name: "Chandratal", note: "Lakeside camp — 4,250 m" },
    { name: "Manali", note: "Afternoon halt" },
    { name: "Delhi", note: "Morning drop" },
  ],

  /*
    Openly licensed Wikimedia Commons frames already on the site, picked
    because none of them shows snow. Source, author and licence for each are
    in public/images/CREDITS.md and data/imageCredits.ts.

    The site has no Chandratal photograph yet. The deck's own pages have
    group photos at the lake, Chitkul and Chicham. Swap them in here if the
    owner wants customers' faces on the site.

    In day order: Chitkul (Day 2), Nako and Tabo (Day 4), Langza and the
    Spiti river (Day 5), Chicham and Key (Day 6), the valley road out of
    Kaza (Day 7), Old Manali (Day 8).
  */
  gallery: [
    {
      src: "/images/gallery/chitkul-baspa-valley.webp",
      alt: "The Baspa river winding below Chitkul, pine forest on one bank and bare peaks closing the valley",
    },
    {
      src: "/images/gallery/nako-village-lake.webp",
      alt: "Nako village and its small lake ringed with autumn-gold trees, the Trans-Himalaya behind",
    },
    {
      src: "/images/gallery/tabo-monastery-chortens.webp",
      alt: "The mud-brick chortens and walls of Tabo monastery under a deep blue sky",
    },
    {
      src: "/images/gallery/langza-buddha-walk.webp",
      alt: "Travellers walking out to the Langza Buddha statue across the open summer meadow",
    },
    {
      src: "/images/gallery/spiti-river-cliffs.webp",
      alt: "The braided Spiti river cutting through eroded cliffs on the road between Tabo and Kaza",
    },
    {
      src: "/images/gallery/chicham-bridge-towers.webp",
      alt: "The yellow towers of Chicham bridge, Asia's highest suspension bridge, against a summer sky",
    },
    {
      src: "/images/gallery/key-monastery-sunrise.webp",
      alt: "Key Monastery stepped across its hilltop as morning light floods the Spiti valley",
    },
    {
      src: "/images/gallery/spiti-valley-road-kaza.webp",
      alt: "The wide Spiti valley and its river beside the road out of Kaza",
    },
    {
      src: "/images/gallery/old-manali-riverside.webp",
      alt: "The riverside lane in Old Manali at dusk, café lights coming on under the pines",
    },
  ],

  facts: [
    { icon: "clock", label: "Duration", value: "8N / 9D" },
    { icon: "pin", label: "Pickup & Drop", value: "Delhi – Delhi" },
    { icon: "users", label: "Trip Type", value: "Group Trip" },
    { icon: "mountain", label: "Max Altitude", value: "Chandratal — 4,250 m" },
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
    heading: "About Summer Spiti",
    intro:
      "Summer is when the whole Spiti circuit opens. This trip runs Delhi to Delhi as a full loop: in through Kinnaur by Chitkul, Kalpa and the old Hindustan–Tibet road, up into Spiti for two nights in Kaza, then out over Kunzum Pass to camp at Chandratal before coming down through Manali.",
    more: [
      "It is the season of clear blue skies, green barley fields around the villages and open high roads. Monasteries such as Tabo, Dhankar and Key, the fossil village of Langza, Hikkim's post office and Chicham bridge all sit along the way.",
      "Coming in through Kinnaur gains height gradually before Kaza, which helps the body adjust. Chandratal is the highest night of the trip, at about 4,250 m, in shared tents under a sky dark enough to see the Milky Way.",
    ],
  },

  highlights: [
    "Chitkul, the last village on the Indian side of the Baspa valley, and Hindustan ka Akhri Dhaba",
    "Kinner Kailash views from Kalpa",
    "Khab Sangam, where the Spiti and Sutlej rivers meet",
    "Nako village and Gue on the way to Tabo",
    "Tabo Monastery, the 'Ajanta of the Himalayas'",
    "Dhankar Monastery on its cliff top",
    "Langza's Medicine Buddha, Komic and Hikkim's post office",
    "Key Monastery, Kibber village and Chicham, Asia's highest suspension bridge",
    "A night camping at Chandratal lake under the Milky Way",
    "A few hours in Manali and the Old Manali market",
  ],

  months: [
    {
      name: "May",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "The season opens; snow still lines the high passes.",
    },
    {
      name: "June",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Long, bright days and the high roads opening up.",
    },
    {
      name: "July",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Green fields around the villages. Monsoon rain on the Manali side can slow the roads.",
    },
    {
      name: "August",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Peak summer in the valley, still with monsoon spells on the Manali side.",
    },
    {
      name: "September",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Clear skies return, and the barley turns gold for the harvest.",
    },
    {
      name: "October",
      temp: "[Temperature range]",
      snow: "[Snow level]",
      text: "Crisp, cold nights and autumn colours before the passes close.",
    },
  ],

  places: [
    { name: "Chitkul", text: "Last village of the Baspa valley" },
    { name: "Kalpa", text: "Facing the Kinner Kailash range" },
    { name: "Khab Sangam", text: "Spiti and Sutlej rivers meet" },
    { name: "Nako", text: "High village with a lunch halt" },
    { name: "Gue", text: "Village stop on the way to Tabo" },
    { name: "Tabo", text: "The 'Ajanta of the Himalayas'" },
    { name: "Dhankar", text: "Cliff-top monastery" },
    { name: "Langza", text: "Medicine Buddha and fossils" },
    { name: "Komic", text: "Among the highest motorable villages" },
    { name: "Hikkim", text: "World's highest post office" },
    { name: "Key", text: "Spiti's biggest monastery" },
    { name: "Kibber", text: "Snow leopard, ibex and red fox country" },
    { name: "Chicham", text: "Asia's highest suspension bridge" },
    { name: "Chandratal", text: "Lakeside camp under the Milky Way" },
    { name: "Manali", text: "Old Manali market halt" },
  ],

  altitude: {
    title: "Travelling at high altitude",
    points: [
      "This trip climbs from the Sutlej valley to Kaza at about 11,980 ft (roughly 3,650 m), and then to Chandratal at about 4,250 m (roughly 13,950 ft) for the highest night. Even in summer, nights up there are cold.",
      "Climb gradually, drink plenty of water, rest on arrival and avoid alcohol and smoking during the first days. Tell your trip captain straight away about headache, nausea, dizziness or breathlessness. Going down to a lower altitude is the most reliable treatment for altitude sickness.",
      "If you have a heart, lung or blood-pressure condition, are pregnant, or take regular medication, speak to your doctor before booking.",
    ],
    note: "General guidance only — verify with a medical professional before travel.",
  },

  itineraryPdf: "",

  days: [
    {
      n: 1,
      title: "Delhi — overnight journey to Shimla",
      summary: "Evening assembly in Delhi and an overnight bus to the hills.",
      details: [
        "Assemble at the boarding point in Delhi, Kashmiri Gate, and meet your trip captain",
        "Start the overnight journey to Shimla and get to know your co-travellers",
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
      summary: "Breakfast near Kufri or Narkanda, then the Hindustan–Tibet road.",
      details: [
        "Arrive in Shimla and halt near Kufri or Narkanda for breakfast",
        "Drive on through Kufri and Narkanda along the Hindustan–Tibet road toward Chitkul",
        "Reach Chitkul by evening, with the overnight stay in the Sangla valley",
      ],
      drive: "7h 00m",
      distance: "243 km",
      stay: "Chitkul / Sangla",
      meals: "Dinner",
    },
    {
      n: 3,
      title: "Chitkul / Sangla → Kalpa",
      summary: "India's last village, the Baspa river and Kinner Kailash.",
      details: [
        "After an early breakfast, set out from Chitkul / Sangla toward Kalpa",
        "Cross Rakchham and its bridge, with wide views of the mountain ranges all around",
        "Visit Chitkul, India's last village, and eat momos or rajma chawal at Hindustan ka Akhri Dhaba",
        "Spend some time beside the Baspa river",
        "Check in for the night at Kalpa, facing the Kinner Kailash peak",
      ],
      drive: "[Drive time]",
      distance: "[Distance]",
      stay: "Kalpa",
      meals: "Breakfast, Dinner",
    },
    {
      n: 4,
      title: "Kalpa → Nako / Tabo via Khab Sangam",
      summary: "Where two rivers meet, Nako for lunch, and Tabo Monastery.",
      details: [
        "After breakfast, drive from Kalpa toward Tabo, home to the oldest monastery in Spiti",
        "See the Spiti and Sutlej rivers meet at Khab Sangam",
        "Halt at Nako village for lunch, and stop at Gue",
        "Walk through Tabo Monastery, known as the 'Ajanta of the Himalayas', and talk with the monks or villagers if you like",
        "Home-cooked dinner and an overnight homestay in Nako or Tabo",
      ],
      drive: "[Drive time]",
      distance: "[Distance]",
      stay: "Nako / Tabo homestay",
      meals: "Breakfast, Dinner",
    },
    {
      n: 5,
      title: "Tabo → Kaza via Dhankar, Langza, Komic & Hikkim",
      summary: "A cliff-top monastery, a giant Buddha and the world's highest post office.",
      details: [
        "After breakfast, drive from Tabo toward Kaza along the Spiti river",
        "Stop at Dhankar village and meet the monks of the cliff-top Dhankar Monastery",
        "Visit Langza, the fossil village, and its Medicine Buddha statue",
        "Reach Komic, one of the highest motorable villages in the world",
        "End the day's sightseeing at Hikkim and its post office, the highest in the world",
        "Check in to a homestay in Kaza, with a home-cooked dinner",
      ],
      drive: "3h 30m",
      distance: "110 km",
      stay: "Kaza homestay",
      meals: "Breakfast, Dinner",
    },
    {
      n: 6,
      title: "Kaza — Key Monastery, Kibber & Chicham",
      summary: "Spiti's biggest monastery and Asia's highest bridge.",
      details: [
        "After breakfast, visit Key Monastery, the biggest in Spiti, and have herbal tea in its kitchen",
        "Explore Kibber village, home to the snow leopard, Himalayan ibex and red fox",
        "Photograph Chicham bridge, Asia's highest suspension bridge, which links Kibber to Chicham",
        "Return to Kaza for a home-cooked dinner and the night in the homestay",
      ],
      drive: "1h 30m",
      distance: "48 km",
      stay: "Kaza homestay",
      meals: "Breakfast, Dinner",
    },
    {
      n: 7,
      title: "Kaza → Chandratal",
      summary: "Over Kunzum Pass to a night camping by the lake.",
      details: [
        "After breakfast, leave Kaza and drive over Kunzum Pass toward Chandratal",
        "Spend the afternoon by Chandratal lake",
        "After dark, watch the Milky Way in an unpolluted Himalayan sky",
        "Overnight in tents at the Chandratal camp. Tents here are shared, whatever room type you booked",
      ],
      drive: "[Drive time]",
      distance: "[Distance]",
      stay: "Chandratal camp (shared tents)",
      meals: "Breakfast, Dinner",
    },
    {
      n: 8,
      title: "Chandratal → Manali — overnight to Delhi",
      summary: "A lakeside morning, a few hours in Manali, then the bus home.",
      details: [
        "Wake to a view of Chandratal lake",
        "Drive down to Manali, with a few hours to see local Manali and the Old Manali market",
        "Board the overnight Volvo to Delhi",
      ],
      drive: "[Drive time]",
      distance: "[Distance]",
      stay: "Overnight journey",
      meals: "Breakfast",
    },
    {
      n: 9,
      title: "Arrival in Delhi",
      summary: "Early-morning arrival and the end of the trip.",
      details: ["Reach Delhi early in the morning, and the trip ends"],
      drive: "—",
      distance: "—",
      stay: "Trip ends",
      meals: "No meals",
    },
  ],

  inclusions: [
    "Transport from Delhi to Shimla and back",
    "Sharing-based accommodation through the trip",
    "Breakfast and dinner — from dinner on Day 2 to breakfast on Day 8",
    "SUV or tempo traveller for transfers and sightseeing as per the itinerary",
    "All Inner Line Permits",
    "Safety equipment — first aid, medical kit and oxygen cylinders",
    "An experienced guide through the trip",
  ],

  exclusions: [
    "Any meals or stays beyond those listed in the inclusions",
    "Food and beverages such as alcoholic drinks, mineral water and meals or lunch on the highway",
    "Any personal expenses",
    "Any specific component not mentioned in the inclusions",
    "5% GST (service tax)",
  ],

  pricing: {
    fromPrice: 17999,
    oldPrice: null,
    offer: "Join at Shimla, leave at Manali from ₹16,999",
    /**
     * The deck has two tables. Delhi to Delhi is the full trip and fills the
     * occupancy rows: triple ₹17,999, dual ₹18,999.
     *
     * Shimla to Manali (₹1,000 less) skips the two Volvo legs. It goes in
     * `note`, not the rows, because the booking panel prices one route only.
     * The card and `tripFromPrice` therefore read ₹17,999. Advertising the
     * cheaper ₹16,999 as the "from" price would quote a figure for a trip
     * that starts and ends somewhere other than the card's Delhi – Delhi.
     */
    occupancy: [
      { id: "triple", label: "Triple Sharing", short: "Triple", price: 17999 },
      { id: "double", label: "Dual Sharing", short: "Dual", price: 18999 },
    ],
    gst: "5% GST extra",
    booking: "₹5,000 per person",
    note: "Joining at Shimla and leaving at Manali instead of Delhi: triple ₹16,999, dual ₹17,999 per person. The Chandratal camp night is in shared tents on every booking.",
  },

  batchMonths: ["May", "Jun", "Jul", "Aug", "Sep", "Oct"],

  /** The deck's 2027 calendar: weekly Saturday departures, 15 May to 9 Oct. */
  batches: [
    {
      id: "may-15",
      month: "May",
      start: "15 May 2027",
      end: "23 May 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "may-22",
      month: "May",
      start: "22 May 2027",
      end: "30 May 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "may-29",
      month: "May",
      start: "29 May 2027",
      end: "06 Jun 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "jun-05",
      month: "Jun",
      start: "05 Jun 2027",
      end: "13 Jun 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jun-12",
      month: "Jun",
      start: "12 Jun 2027",
      end: "20 Jun 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jun-19",
      month: "Jun",
      start: "19 Jun 2027",
      end: "27 Jun 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jun-26",
      month: "Jun",
      start: "26 Jun 2027",
      end: "04 Jul 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "jul-03",
      month: "Jul",
      start: "03 Jul 2027",
      end: "11 Jul 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jul-10",
      month: "Jul",
      start: "10 Jul 2027",
      end: "18 Jul 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jul-17",
      month: "Jul",
      start: "17 Jul 2027",
      end: "25 Jul 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jul-24",
      month: "Jul",
      start: "24 Jul 2027",
      end: "01 Aug 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "jul-31",
      month: "Jul",
      start: "31 Jul 2027",
      end: "08 Aug 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "aug-07",
      month: "Aug",
      start: "07 Aug 2027",
      end: "15 Aug 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "aug-14",
      month: "Aug",
      start: "14 Aug 2027",
      end: "22 Aug 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "aug-21",
      month: "Aug",
      start: "21 Aug 2027",
      end: "29 Aug 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "aug-28",
      month: "Aug",
      start: "28 Aug 2027",
      end: "05 Sep 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "sep-04",
      month: "Sep",
      start: "04 Sep 2027",
      end: "12 Sep 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "sep-11",
      month: "Sep",
      start: "11 Sep 2027",
      end: "19 Sep 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "sep-18",
      month: "Sep",
      start: "18 Sep 2027",
      end: "26 Sep 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "sep-25",
      month: "Sep",
      start: "25 Sep 2027",
      end: "03 Oct 2027",
      status: "Available",
      prices: null,
    },

    {
      id: "oct-02",
      month: "Oct",
      start: "02 Oct 2027",
      end: "10 Oct 2027",
      status: "Available",
      prices: null,
    },
    {
      id: "oct-09",
      month: "Oct",
      start: "09 Oct 2027",
      end: "17 Oct 2027",
      status: "Available",
      prices: null,
    },
  ],

  packing: [
    {
      title: "Clothing",
      icon: "shirt",
      items: [
        "Warm jacket — nights are cold at Kaza and Chandratal",
        "Thermal wear",
        "Winter t-shirts and warm layers",
        "Woollen cap",
        "Warm gloves",
        "Warm socks",
      ],
    },
    {
      title: "Footwear & Bags",
      icon: "boot",
      items: ["Sports shoes with good grip", "Backpack", "Towel"],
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
        "Altitude medication only on a doctor's advice",
        "Sunscreen — the high-altitude sun is strong",
        "Sanitiser",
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
    { icon: "leaf", text: "Leave no trace — keep Chandratal's shore clean" },
    {
      icon: "mountain",
      text: "Acclimatise and travel responsibly at altitude",
    },
  ],

  paymentPolicy: {
    rows: [
      {
        stage: "Booking advance",
        amount: "₹5,000 per person",
        due: "On booking, to reserve your seat",
      },
      {
        stage: "Balance",
        amount: "Remaining trip cost",
        due: "At least 15 days before departure",
      },
    ],
    notes: [
      "Share an ID proof (Aadhaar card, driving licence or passport) when you book.",
      "The booking confirmation receipt is sent by email and WhatsApp.",
      "5% GST is charged on top of the quoted price.",
      "[Accepted payment modes — confirm]",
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
      a: "Yes, and all Inner Line Permits are included in the trip cost, so you do not need to arrange them. Carry an original government photo ID, as permits are issued against it.",
    },
    {
      q: "Which meals are included?",
      a: "Breakfast and dinner, from dinner on Day 2 through to breakfast on Day 8. Lunches, highway meals, mineral water and any drinks are not included.",
    },
    {
      q: "Can I join at Shimla instead of Delhi?",
      a: "Yes. Joining at Shimla and leaving at Manali skips the two overnight bus legs and costs ₹1,000 less: triple ₹16,999 and dual ₹17,999 per person, plus GST.",
    },
    {
      q: "Do I get my own room at Chandratal?",
      a: "No. The Chandratal night is in shared tents on every booking, whatever room type you chose for the rest of the trip.",
    },
    {
      q: "How do I book, and what do I pay up front?",
      a: "Pay ₹5,000 per person to reserve your seat, and the rest at least 15 days before departure. Share an ID proof (Aadhaar card, driving licence or passport), and you will get a booking confirmation receipt by email and WhatsApp.",
    },
    {
      q: "I'm travelling from outside Delhi — when should I arrive?",
      a: "Book trains or flights that reach Delhi no later than 5 pm on the trip start day. For the return, book services leaving Delhi after 2 pm on the final day, as the bus arrives early in the morning.",
    },
    {
      q: "What happens if roads are closed or the weather turns?",
      a: "Weather, road conditions and the group's physical condition can all force a change of plan. The schedule may be changed for safety, comfort and general well-being, so treat the itinerary as the intended plan, not a guarantee.",
    },
    {
      q: "What is Acute Mountain Sickness?",
      a: "AMS is the body's reaction to lower oxygen at high altitude. Common signs are headache, nausea, tiredness, dizziness and poor sleep. Climbing gradually and staying hydrated help. If symptoms get worse, rest, go down to a lower altitude and get medical help. Oxygen cylinders and a medical kit travel with the group.",
    },
    {
      q: "Will mobile networks work?",
      a: "Coverage is limited. Expect no signal on long stretches, and none at Chandratal. Larger places such as Kaza usually have some signal on selected networks. [Confirm which networks work.]",
    },
    {
      q: "Are ATMs available?",
      a: "There are only a few ATMs in the valley, and they can be unreliable, so carry enough cash. [Confirm.]",
    },
    { q: "Is the trip suitable for solo female travellers?", a: "[Confirm.]" },
    { q: "Is there an age limit?", a: "[Confirm.]" },
    {
      q: "Can I travel on my own dates?",
      a: "Yes. A private, customised trip can run on your own dates. Get in touch and we will plan it with you.",
    },
  ],

  relatedTrips: spitiPackagesExcept([
    "Spiti Valley Summer Group Trip",
    "Spiti Valley 4x4 Summer Self-Drive Expedition",
  ]),

  cta: {
    heading: "Ready for Spiti in Summer?",
    text: "Let's plan your next Himalayan adventure.",
  },

  enquiryConfig: {
    packageName: "Spiti Valley Summer Group Trip",
    sourcePage: "/spiti-valley/summer-spiti-valley-group-trip",
  },
};
