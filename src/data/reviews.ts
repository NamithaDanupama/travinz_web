export interface Review {
  id: string;
  author: string;
  origin: string;
  countryCode: string; // e.g. DE, GB, AU, FR
  flag: string;
  rating: number;
  date: string;
  tourTaken: string;
  text: string;
  avatar?: string;
}

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Maximilian & Sarah Weber",
    origin: "Munich, Germany",
    countryCode: "DE",
    flag: "🇩🇪",
    rating: 5,
    date: "November 2026",
    tourTaken: "12-Day Grand Odyssey",
    text: "From our first WhatsApp call with the Travinz team in Germany to our private chauffeur Shantha in Colombo, everything was world-class. Shantha was so respectful, knowledgeable, and always punctual. We spotted 3 leopards in Yala and the train ride to Ella was breathtaking. Unforgettable experience!",
  },
  {
    id: "rev-2",
    author: "Dr. James Thornton",
    origin: "London, United Kingdom",
    countryCode: "GB",
    flag: "🇬🇧",
    rating: 5,
    date: "October 2026",
    tourTaken: "8-Day Classic Sri Lanka",
    text: "Travinz crafted an immaculate bespoke itinerary for our 20th anniversary. Having a dedicated luxury car and chauffeur eliminated all stress. The boutique hotels they selected in Sigiriya and Galle Fort were pure luxury. We will be back!",
  },
  {
    id: "rev-3",
    author: "Lukas & Katharina Schmidt",
    origin: "Frankfurt, Germany",
    countryCode: "DE",
    flag: "🇩🇪",
    rating: 5,
    date: "September 2026",
    tourTaken: "14-Day Ultimate Sanctuary",
    text: "Operating since 2016 really shows in their deep local connections. We had access to sunrise climbs at Sigiriya before any crowds, private tea tasting with the master planter, and a secluded villa in Bentota. Highly recommended to any European traveler wanting true authenticity.",
  },
  {
    id: "rev-4",
    author: "Elena Rostova",
    origin: "Zurich, Switzerland",
    countryCode: "CH",
    flag: "🇨🇭",
    rating: 5,
    date: "August 2026",
    tourTaken: "6-Day Ceylon Highlights",
    text: "Seamless 24/7 concierge support. Whenever we had a question about dinner spots or temple dress codes, the Travinz WhatsApp concierge replied in seconds. Safe, warm, and exceptionally professional.",
  }
];

export const TRUST_METRICS = [
  { value: "2016", label: "Operating Inbound Since" },
  { value: "4.9/5", label: "Average Traveler Rating" },
  { value: "100%", label: "Bespoke & Tailor-Made" },
  { value: "24/7", label: "In-Country Chauffeur & Concierge" },
];
