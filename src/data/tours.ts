export interface DayItinerary {
  day: number;
  title: string;
  location: string;
  highlights: string[];
  description: string;
  stay?: string;
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  durationDays: number;
  subtitle: string;
  overview: string;
  heroImage: string;
  route: string[];
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: DayItinerary[];
  bestSeason: string;
  travelStyle: string;
  startingPriceUSD: number;
}

export const TOURS: Tour[] = [
  {
    id: "tour-6-days",
    slug: "6-days",
    title: "6 Days Highlights Tour",
    durationDays: 6,
    subtitle: "A whirlwind journey through ancient kingdoms, misty tea hills, train rides, and golden beaches.",
    overview: "Experience the essential wonders of Sri Lanka in 6 unforgettable days. From climbing the iconic Sigiriya Rock Fortress and feeding rescued elephants to riding the scenic blue train in Ella and relaxing on Bentota beach.",
    heroImage: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1600&q=80",
    route: ["Colombo Airport", "Sigiriya & Dambulla", "Kandy", "Nuwara Eliya", "Ella", "Bentota Beach", "Colombo"],
    highlights: [
      "Pinnawala Elephant Rehabilitation Center & Minneriya Safari",
      "Climb Sigiriya Lion Rock Fortress (UNESCO World Heritage Site)",
      "Traditional Village Tour with bullock cart ride & clay pot cooking demonstration",
      "Sacred Temple of the Tooth Relic & Cultural Kandyan Dance Show",
      "World-Famous Scenic Blue Train Ride from Nanu Oya to Ella",
      "Nine Arches Bridge & Little Adam's Peak hike",
      "Madu River Mangrove Boat Safari & Sea Turtle Conservation Hatchery",
      "Colombo City Tour & Dutch Hospital Shopping",
    ],
    included: [
      "Accommodation – Handpicked 3-Star & 4-Star Hotels (Bed & Breakfast)",
      "Private Air-Conditioned Transport & Airport Transfers (Unlimited Mileage)",
      "Service of an English / German-speaking Professional Chauffeur-Guide",
      "All Fuel Costs, Highway Tolls, and Parking Fees",
      "Driver Expenses & Driver Accommodation",
      "All Government Taxes & Service Charges",
      "24/7 Dedicated Local Travinz In-Country Support",
    ],
    excluded: [
      "International Flights & Visa Fees",
      "Monument & National Park Entrance Tickets (Pay at venue)",
      "Lunch & Dinner (Chauffeur recommends authentic local spots)",
      "Personal Expenses, Alcoholic Beverages & Tips",
    ],
    bestSeason: "Year-Round (Best Nov – Apr)",
    travelStyle: "Highlights, Culture, Mountain Rail & Beach",
    startingPriceUSD: 550,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Sri Lanka! & Transfer to Sigiriya",
        location: "Sigiriya / Dambulla",
        highlights: ["Meet & Greet at Colombo Airport (CMB)", "Pinnawala Elephant Sanctuary", "Optional Minneriya 4x4 Jeep Safari"],
        description: "Meet your private chauffeur at the airport. Visit Pinnawala Elephant Rehabilitation Center to see rescued elephants bathing in the river. In the afternoon, enjoy an optional 4x4 open-top safari witnessing massive wild elephant gatherings.",
        stay: "Nature Friendly Resort, Dambulla"
      },
      {
        day: 2,
        title: "Tradihill: Ancient Sigiriya & The Royal City of Kandy",
        location: "Sigiriya & Kandy",
        highlights: ["Climb 5th-century Sigiriya Rock Fortress", "Authentic Bullock Cart & Catamaran Village Tour", "Temple of the Tooth Relic & Cultural Dance"],
        description: "Ascend the legendary 5th-century citadel of Sigiriya before the midday sun. Enjoy a traditional village lunch cooked on firewood. In the afternoon, journey to Kandy and witness the sacred evening rituals at the Temple of the Tooth Relic.",
        stay: "Mount View Hotel, Kandy"
      },
      {
        day: 3,
        title: "Misty: Royal Gardens, Ceylon Tea Hills & Little England",
        location: "Nuwara Eliya",
        highlights: ["Peradeniya Royal Botanical Garden", "Ceylon Tea Plantation & Factory Tasting", "Colonial Nuwara Eliya Town Stroll"],
        description: "Explore 4,000+ plant species and giant orchids at Peradeniya. Ascend through emerald tea valleys to Nuwara Eliya. Learn how world-famous Ceylon tea is crafted and enjoy a fresh tasting session.",
        stay: "Mount View Hotel, Nuwara Eliya"
      },
      {
        day: 4,
        title: "Misty to Scenic Ella: The World-Famous Mountain Blue Train",
        location: "Ella",
        highlights: ["Iconic Blue Train Ride from Nanu Oya to Ella", "Nine Arches Bridge Viaduct", "Little Adam's Peak Sunset Hike"],
        description: "Board the legendary blue train through cascading waterfalls and clouds. In Ella, hike up to the dramatic colonial Nine Arches Bridge and watch the train cross, followed by panoramic sunset views from Little Adam's Peak.",
        stay: "Mount View Hotel, Ella"
      },
      {
        day: 5,
        title: "Breezy: Madu River Safari & Golden Bentota Beach",
        location: "Bentota",
        highlights: ["Sea Turtle Conservation Hatchery", "Madu River Mangrove Boat Safari", "Sunset on Bentota Beach"],
        description: "Descend to the southern coastal sands of Bentota. Cruise through secret mangrove tunnels on the Madu River spotting water monitors, and visit a sea turtle hatchery to release baby hatchlings into the ocean.",
        stay: "Sea View Hotel, Bentota"
      },
      {
        day: 6,
        title: "Colombo City Heritage Tour & International Departure",
        location: "Colombo / Departure",
        highlights: ["Red Mosque & Gangaramaya Temple", "Independence Memorial Square", "Shopping at Dutch Hospital & BIA Transfer"],
        description: "Explore Colombo's architectural wonders, vibrant Pettah bazaar, and modern waterfront. Your private chauffeur transfers you smoothly to Colombo Airport for your flight home.",
        stay: "Departure"
      }
    ]
  },
  {
    id: "tour-8-days",
    slug: "8-days",
    title: "8 Days Classic Tour",
    durationDays: 8,
    subtitle: "The definitive island expedition combining ancient UNESCO wonders, mountain rail, wildlife safari, and beaches.",
    overview: "Our most popular tour for first-time visitors. Journey seamlessly from the ancient ruins of Sigiriya and Polonnaruwa to the misty tea sanctuaries of Ella and the warm sands of the southern coast.",
    heroImage: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1600&q=80",
    route: ["Airport", "Sigiriya", "Polonnaruwa", "Kandy", "Nuwara Eliya", "Ella", "Bentota / Mirissa", "Airport"],
    highlights: [
      "Sigiriya Rock Fortress & Dambulla Golden Cave Temple",
      "Polonnaruwa UNESCO Ancient Capital & Gal Vihara Buddha statues",
      "Kandy Sacred Temple of the Tooth & Botanical Gardens",
      "World-Famous Blue Train Journey across tea mountains to Ella",
      "Nine Arches Bridge & Little Adam's Peak hike",
      "Madu River Mangrove Safari & Sea Turtle Sanctuary",
      "Leisurely relaxation on golden palm-lined southern beaches",
    ],
    included: [
      "Accommodation – Handpicked 3-Star & 4-Star Hotels (Bed & Breakfast)",
      "Private Air-Conditioned Transport & Airport Transfers (Unlimited Mileage)",
      "Service of an English / German-speaking Tour Guide / Chauffeur",
      "Cost of Fuel, Tolls, and Parking Fees",
      "Driver Accommodation & Driver Meals",
      "All Government Taxes & Service Charges",
      "24/7 Dedicated Concierge Support",
    ],
    excluded: [
      "International Airfare & Visa Fees",
      "Entrance Fees to Sites & National Parks",
      "Lunch & Dinner",
      "Personal Expenses & Gratuities",
    ],
    bestSeason: "October – May",
    travelStyle: "Classic Highlights, Heritage & Scenic Rail",
    startingPriceUSD: 700,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Sri Lanka! & Transfer to Sigiriya",
        location: "Sigiriya / Dambulla",
        highlights: ["Airport VIP Meet & Greet", "Pinnawala Elephant Sanctuary", "Minneriya Wild Elephant Safari"],
        description: "Meet your private chauffeur at Colombo Airport. Journey towards the cultural heartland, stopping to observe rescued elephants at Pinnawala.",
        stay: "Nature Friendly Resort, Dambulla"
      },
      {
        day: 2,
        title: "Tradihill: The Eighth Wonder at Sigiriya & Village Life",
        location: "Sigiriya",
        highlights: ["Sigiriya Lion Rock climb", "Traditional village catamaran tour", "Authentic curry lunch demonstration"],
        description: "Ascend Sigiriya Rock Fortress at sunrise. Experience rural village life with a bullock cart ride and cooking demonstration.",
        stay: "Nature Friendly Resort, Sigiriya"
      },
      {
        day: 3,
        title: "Medieval Splendor of Polonnaruwa & East Coast Transition",
        location: "Polonnaruwa",
        highlights: ["Gal Vihara carved granite statues", "Vatadage & Royal Palace ruins"],
        description: "Cycle leisurely or drive through the majestic ruins of medieval Polonnaruwa.",
        stay: "Nature Friendly Resort, Dambulla"
      },
      {
        day: 4,
        title: "Dambulla Golden Caves & Kandy Royal Capital",
        location: "Kandy",
        highlights: ["Dambulla Cave Temples", "Matale Spice Garden", "Temple of the Tooth Relic & Cultural Dance"],
        description: "Explore 2,000-year-old painted cave sanctuaries before traveling into the sacred hill capital of Kandy.",
        stay: "Mount View Hotel, Kandy"
      },
      {
        day: 5,
        title: "Royal Botanical Gardens & High Tea Mountains",
        location: "Nuwara Eliya",
        highlights: ["Peradeniya giant palms & orchids", "Tea Factory masterclass & tasting", "Little England colonial town"],
        description: "Ascend past swirling waterfalls into the cool mountain air of Nuwara Eliya.",
        stay: "Mount View Hotel, Nuwara Eliya"
      },
      {
        day: 6,
        title: "The Scenic Mountain Blue Train to Ella",
        location: "Ella",
        highlights: ["Panoramic train ride", "Nine Arches Bridge", "Little Adam's Peak hike"],
        description: "Ride the world's most romantic train line curving through tea hills to Ella.",
        stay: "Mount View Hotel, Ella"
      },
      {
        day: 7,
        title: "Breezy: Coastal Descent to Bentota & Turtle Sanctuary",
        location: "Bentota",
        highlights: ["Ravana Falls", "Sea turtle conservation hatchery", "Madu River mangrove safari"],
        description: "Descend from the peaks to golden palm beaches and relax by the warm ocean.",
        stay: "Sea View Hotel, Bentota"
      },
      {
        day: 8,
        title: "Explore Colombo & International Departure",
        location: "Colombo / Departure",
        highlights: ["Red Mosque & Gangaramaya Temple", "Souvenir shopping", "Colombo Airport transfer"],
        description: "Enjoy a final seaside breakfast and Colombo city tour before your airport departure.",
        stay: "Departure"
      }
    ]
  },
  {
    id: "tour-12-days",
    slug: "12-days",
    title: "12 Days Grand Island Odyssey",
    durationDays: 12,
    subtitle: "A comprehensive expedition spanning ancient kingdoms, pristine east coast beaches, mountain rail, and wildlife safaris.",
    overview: "Crafted for travelers wanting to experience both the cultural triangle and the untouched beaches of Nilaveli/Uppuveli, paired with the mountain beauty of Nuwara Eliya and Ella.",
    heroImage: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1600&q=80",
    route: ["Airport", "Sigiriya", "Polonnaruwa", "Trincomalee / Nilaveli", "Kandy", "Nuwara Eliya", "Ella", "Yala Safari", "Galle", "Colombo"],
    highlights: [
      "Sigiriya Rock Fortress & Dambulla Cave Temple",
      "Polonnaruwa UNESCO Ancient Capital ruins",
      "Trincomalee Koneswaram Temple & Pigeon Island Snorkeling",
      "Whale & dolphin watching off the east coast",
      "Kandy Temple of the Tooth & Cultural Performance",
      "Tea factory tour & colonial Nuwara Eliya",
      "Scenic mountain train to Ella & Nine Arches Bridge",
      "Yala 4x4 leopard safari & Galle Dutch Fortress",
    ],
    included: [
      "Accommodation – Handpicked 3-Star & 4-Star Hotels (Bed & Breakfast)",
      "Private Air-Conditioned Vehicle & Dedicated Chauffeur-Guide",
      "All Fuel, Highway Tolls, and Parking Charges",
      "Driver Expenses & Driver Accommodation",
      "All Government Taxes & Service Fees",
      "24/7 Local Concierge Support",
    ],
    excluded: [
      "Airfare & Visa Fees",
      "Site Entrance Fees (Sigiriya, Temples, National Parks)",
      "Lunch & Dinner",
      "Optional Water Sports & Tips",
    ],
    bestSeason: "Year-Round (Best Nov – Apr for South/West; May – Oct for East)",
    travelStyle: "Heritage, Beaches, Marine Life & Highlands",
    startingPriceUSD: 1050,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Sri Lanka! & Transfer to Sigiriya",
        location: "Sigiriya",
        highlights: ["Airport VIP Greeting", "Pinnawala Elephants", "Eco-resort rest"],
        description: "Meet your private chauffeur and travel to Sigiriya.",
        stay: "Nature Friendly Resort, Dambulla"
      },
      {
        day: 2,
        title: "Sigiriya Lion Rock & Traditional Village Catamaran Tour",
        location: "Sigiriya",
        highlights: ["Sigiriya rock climb", "Bullock cart & catamaran ride"],
        description: "Climb the palace in the clouds and savor a traditional village lunch.",
        stay: "Nature Friendly Resort, Sigiriya"
      },
      {
        day: 3,
        title: "Polonnaruwa Ancient Citadel & Transfer to East Coast",
        location: "Polonnaruwa & Trincomalee",
        highlights: ["Polonnaruwa ruins", "Koneswaram Cliff Temple", "Nilaveli Beach"],
        description: "Explore the ancient capital and drive to the idyllic turquoise waters of Trincomalee.",
        stay: "Sea View Hotel, Nilaveli"
      },
      {
        day: 4,
        title: "Pigeon Island Snorkeling & Whale Watching",
        location: "Trincomalee / Nilaveli",
        highlights: ["Pigeon Island coral reefs", "Dolphin & whale watching"],
        description: "Snorkel with tropical fish, reef sharks, and sea turtles in crystal-clear bays.",
        stay: "Sea View Hotel, Nilaveli"
      },
      {
        day: 5,
        title: "Trincomalee Coastal Bliss & Relaxation",
        location: "Nilaveli Beach",
        highlights: ["Tranquil white sandy beaches", "Fresh seafood beach dining"],
        description: "A leisure day enjoying calm warm waters and coastal serenity.",
        stay: "Sea View Hotel, Nilaveli"
      },
      {
        day: 6,
        title: "Golden Caves of Dambulla & Kandy Foothills",
        location: "Kandy",
        highlights: ["Dambulla Cave Temples", "Spice Garden", "Temple of the Tooth Relic"],
        description: "Travel inland to Kandy and witness the sacred evening drumming rituals.",
        stay: "Mount View Hotel, Kandy"
      },
      {
        day: 7,
        title: "Peradeniya Botanical Gardens & Ascent to Tea Hills",
        location: "Nuwara Eliya",
        highlights: ["Royal Botanical Gardens", "Ambuluwawa Tower", "Tea Factory Tasting"],
        description: "Ascend past tea pluckers and waterfalls into cool, colonial Nuwara Eliya.",
        stay: "Mount View Hotel, Nuwara Eliya"
      },
      {
        day: 8,
        title: "Horton Plains World's End Trek & Gregory Lake",
        location: "Nuwara Eliya",
        highlights: ["World's End sheer cliff drop", "Baker's Falls", "Colonial high tea"],
        description: "Hike windswept cloud forests and enjoy an evening stroll around Gregory Lake.",
        stay: "Mount View Hotel, Nuwara Eliya"
      },
      {
        day: 9,
        title: "The Iconic Mountain Blue Train to Ella",
        location: "Ella",
        highlights: ["Romantic blue train journey", "Nine Arches Bridge", "Little Adam's Peak"],
        description: "Glide over dramatic viaducts and explore the charming mountain town of Ella.",
        stay: "Mount View Hotel, Ella"
      },
      {
        day: 10,
        title: "Wild Yala 4x4 Leopard Safari Expedition",
        location: "Yala National Park",
        highlights: ["Ravana Falls", "4x4 Leopard tracking safari in Yala"],
        description: "Descend into the wild savanna to track leopards, bears, and wild tuskers.",
        stay: "Safari Lodge, Yala"
      },
      {
        day: 11,
        title: "Colonial Galle Dutch Fort & Southern Coast Sunset",
        location: "Galle Fort",
        highlights: ["17th-century UNESCO ramparts", "Lighthouse sunset", "Artisan boutiques"],
        description: "Stroll romantic cobbled lanes and dine overlooking crashing ocean waves.",
        stay: "Sea View Hotel, Galle / Bentota"
      },
      {
        day: 12,
        title: "Colombo Highlights & International Departure",
        location: "Departure",
        highlights: ["Colombo landmarks", "Souvenir shopping", "Airport VIP transfer"],
        description: "Bid farewell to Sri Lanka as your private chauffeur drives you to the airport.",
        stay: "Departure"
      }
    ]
  },
  {
    id: "tour-14-days",
    slug: "14-days",
    title: "14 Days Ultimate Sanctuary Tour",
    durationDays: 14,
    subtitle: "The definitive two-week luxury expedition spanning ancient mysteries, cloud forests, ocean safaris, and beach sanctuaries.",
    overview: "Designed for travelers who want the ultimate Sri Lankan discovery without rush. Delve into ancient kingdoms, track leopards and blue whales, hike highland ridges, and relax at luxurious beach sanctuaries.",
    heroImage: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1600&q=80",
    route: ["Negombo", "Sigiriya", "Polonnaruwa", "Kandy", "Nuwara Eliya", "Ella", "Yala Safari", "Mirissa Whales", "Galle Fort", "Bentota", "Colombo"],
    highlights: [
      "Negombo Dutch Canal & seaside welcome",
      "Sigiriya Lion Rock & Dambulla Golden Cave Temples",
      "Polonnaruwa medieval ruins & Minneriya elephant gathering",
      "Kandy Temple of the Tooth & Cultural Kandyan Dance",
      "Highland tea plantations, Ambuluwawa Tower & Horton Plains World's End",
      "Iconic mountain blue train to Ella & Nine Arches Bridge",
      "Yala National Park 4x4 big game leopard safari",
      "Mirissa whale watching catamaran & Coconut Tree Hill",
      "UNESCO Galle Dutch Fort & Bentota golden beach relaxation",
    ],
    included: [
      "Accommodation – Handpicked 3-Star & 4-Star Hotels (Bed & Breakfast)",
      "Private Air-Conditioned Vehicle & Licensed Chauffeur-Guide",
      "All Fuel, Highway Tolls, and Parking Charges",
      "Driver Expenses & Driver Accommodation",
      "All Government Taxes & Service Charges",
      "24/7 Dedicated Local Concierge Support",
    ],
    excluded: [
      "International Flights & Visa Fees",
      "Monument & National Park Entrance Fees",
      "Lunch & Dinner",
      "Personal Expenses & Gratuities",
    ],
    bestSeason: "November – April",
    travelStyle: "Ultimate Exploration, Safari, Rail & Coast",
    startingPriceUSD: 1200,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Sri Lanka! & Coastal Negombo Retreat",
        location: "Negombo",
        highlights: ["Airport Meet & Greet", "Relax on Negombo beach", "Dutch canal stroll"],
        description: "Arrive at Bandaranaike International Airport. Unwind by the pool or ocean in Negombo.",
        stay: "Sea View Hotel, Negombo"
      },
      {
        day: 2,
        title: "Transfer to Sigiriya & Golden Dambulla Caves",
        location: "Sigiriya",
        highlights: ["Dambulla Cave Temple", "Sigiriya Rock climb", "Traditional village lunch"],
        description: "Climb the palace in the clouds and savor a traditional village lunch cooked on clay pots.",
        stay: "Nature Friendly Resort, Sigiriya"
      },
      {
        day: 3,
        title: "Polonnaruwa Medieval Citadel & Minneriya Elephant Gathering",
        location: "Polonnaruwa & Minneriya",
        highlights: ["Gal Vihara Buddha Statues", "4x4 Elephant Jeep Safari"],
        description: "Explore the ancient medieval capital and watch hundreds of wild elephants gathered around the reservoir.",
        stay: "Nature Friendly Resort, Sigiriya"
      },
      {
        day: 4,
        title: "Spices of Matale & Sacred Kingdom of Kandy",
        location: "Kandy",
        highlights: ["Nalanda Gedige", "Spice Garden", "Temple of the Tooth Relic & Cultural Dance"],
        description: "Journey into the hills of Kandy. Attend the evening pooja ceremony at the Temple of the Tooth.",
        stay: "Mount View Hotel, Kandy"
      },
      {
        day: 5,
        title: "Royal Botanical Gardens, Ambuluwawa Tower & Tea Country",
        location: "Nuwara Eliya",
        highlights: ["Peradeniya giant orchids", "Ambuluwawa Tower view", "Tea Factory tasting"],
        description: "Ascend past swirling waterfalls into the cool mountain air of Nuwara Eliya.",
        stay: "Mount View Hotel, Nuwara Eliya"
      },
      {
        day: 6,
        title: "Horton Plains World's End Trek & Gregory Lake",
        location: "Nuwara Eliya",
        highlights: ["World's End 1,000m sheer drop", "Baker's Falls", "Colonial High Tea"],
        description: "Trek windswept cloud forests and enjoy an evening stroll around Gregory Lake.",
        stay: "Mount View Hotel, Nuwara Eliya"
      },
      {
        day: 7,
        title: "The Scenic Blue Train to Ella & Nine Arches Bridge",
        location: "Ella",
        highlights: ["World-famous train journey", "Nine Arches Bridge", "Little Adam's Peak"],
        description: "Glide over dramatic viaducts and explore the charming mountain town of Ella.",
        stay: "Mount View Hotel, Ella"
      },
      {
        day: 8,
        title: "Descent to Yala Safari Kingdom & Ravana Falls",
        location: "Yala",
        highlights: ["Ravana waterfalls", "Buduruwagala giant rock carvings", "Safari camp check-in"],
        description: "Descend into the southern lowlands of Yala to the calls of peacocks and leopards.",
        stay: "Safari Lodge, Yala"
      },
      {
        day: 9,
        title: "Dawn & Dusk 4x4 Big Game Safaris in Yala",
        location: "Yala National Park",
        highlights: ["Leopard tracking", "Sloth bears & wild tuskers", "Coastal sand dunes"],
        description: "Embark on full-day game drives with an experienced tracker in search of leopards.",
        stay: "Safari Lodge, Yala"
      },
      {
        day: 10,
        title: "Turquoise Bays of Mirissa & Coconut Tree Hill",
        location: "Mirissa",
        highlights: ["Coconut Tree Hill sunset", "Fresh seafood beach dining"],
        description: "Relax on golden palm-fringed sands and sip fresh king coconuts.",
        stay: "Sea View Hotel, Mirissa"
      },
      {
        day: 11,
        title: "Blue Whale Ocean Catamaran Safari & Galle Dutch Fort",
        location: "Mirissa & Galle Fort",
        highlights: ["Morning whale watching cruise", "17th-century UNESCO Fort ramparts"],
        description: "Observe the Earth's largest living mammals before exploring the cobbled lanes of Galle Fort.",
        stay: "Sea View Hotel, Galle"
      },
      {
        day: 12,
        title: "Madu River Mangrove Safari & Bentota Beach Sanctuaries",
        location: "Bentota",
        highlights: ["Turtle conservation hatchery", "Madu river boat safari", "Beach relaxation"],
        description: "Enjoy peaceful mangrove waterways and evening relaxation on Bentota beach.",
        stay: "Sea View Hotel, Bentota"
      },
      {
        day: 13,
        title: "Colombo – Sri Lanka's Vibrant Capital City",
        location: "Colombo",
        highlights: ["Gangaramaya Temple", "Red Mosque", "Independence Square & Pettah Bazaar"],
        description: "Discover historic colonial landmarks, open-air markets, and waterfront dining.",
        stay: "City Hotel, Colombo"
      },
      {
        day: 14,
        title: "Souvenir Shopping & International Departure",
        location: "Departure",
        highlights: ["Final tea & spice shopping", "Private airport transfer"],
        description: "Your private chauffeur ensures a seamless transfer to Colombo Airport for your flight home.",
        stay: "Departure"
      }
    ]
  }
];

export const SERVICES = [
  {
    icon: "Compass",
    title: "Bespoke Journey Design",
    description: "Every itinerary is tailor-made around your personal pace, aesthetic, and interests by our local destination specialists."
  },
  {
    icon: "Car",
    title: "Chauffeur & Executive Fleet",
    description: "Travel in pristine, modern, air-conditioned luxury vehicles driven by government-licensed, English and German-speaking chauffeurs."
  },
  {
    icon: "ShieldCheck",
    title: "24/7 In-Country Concierge",
    description: "Enjoy total peace of mind with 24-hour localized support, instant WhatsApp assistance, and continuous itinerary coordination."
  },
  {
    icon: "Sparkles",
    title: "Curated Boutique Stays",
    description: "Handpicked luxury eco-lodges, restored colonial tea bungalows, and secluded coastal villas inspected personally by our team."
  }
];
