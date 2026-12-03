export interface Destination {
  id: string;
  name: string;
  tagline: string;
  region: string;
  image: string;
  highlights: string[];
  description: string;
  bestSeason?: string;
}

export const DESTINATIONS: Destination[] = [
  {
    id: "west-coast",
    name: "West Coast & Colombo",
    tagline: "The Dynamic Gateway to Sri Lanka",
    region: "Western Coast",
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Colombo Heritage & Dutch Hospital", "Negombo Coastal Lagoons", "Bentota Beach & Madu River Safari", "Galle Face Green Sunsets"],
    description: "The West Coast of Sri Lanka is the country's most vibrant and developed region, stretching along the Indian Ocean from the international gateway near Colombo. Home to the capital city, shopping districts, oceanfront promenades, and coastal retreats, this region offers visitors a perfect introduction to Sri Lanka.",
    bestSeason: "Peak Season: December to March"
  },
  {
    id: "sigiriya",
    name: "Sigiriya & Cultural Triangle",
    tagline: "Ancient Citadels & Sacred Golden Caves",
    region: "Central Province",
    image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Lion Rock UNESCO Fortress", "Dambulla Golden Cave Temple", "Minneriya Wild Elephants", "Pidurangala Sunrise Hike"],
    description: "The epicenter of Sri Lanka's 2,500-year-old royal heritage. Marvel at gravity-defying fortress architecture, ancient water gardens, and cave frescoes preserved through millennia.",
    bestSeason: "Peak Season: January to April"
  },
  {
    id: "kandy",
    name: "Kandy & Sacred Foothills",
    tagline: "The Royal Hill Sanctuary of Ceylon",
    region: "Central Highlands",
    image: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Temple of the Sacred Tooth Relic", "Peradeniya Royal Botanical Gardens", "Kandy Lake Strolls", "Artisan Craft Guilds"],
    description: "Nestled amidst misty green peaks, Kandy was the last kingdom of ancient Sri Lanka. It remains the spiritual soul of the island, steeped in drumming rituals, incense, and lush botanical splendor.",
    bestSeason: "Peak Season: December to April"
  },
  {
    id: "ella",
    name: "Ella & The Tea Valleys",
    tagline: "Romantic Mountain Rail & Cloud Forests",
    region: "Uva Province",
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80",
    highlights: ["World-Famous Nine Arch Bridge", "Little Adam's Peak", "Scenic Mountain Blue Train", "Ravana Falls"],
    description: "A serene highland paradise of endless tea terraces, mountain gaps, and dramatic ravines. Watch the blue train glide over colonial stone arches amidst morning mountain mist.",
    bestSeason: "Peak Season: January to May"
  },
  {
    id: "yala",
    name: "Yala National Park",
    tagline: "Wild Safari Frontier of the Indian Ocean",
    region: "Southern Wilderness",
    image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=80",
    highlights: ["World's Highest Leopard Density", "Sloth Bears & Wild Tusker Elephants", "Coastal Sand Dunes & Lagoons", "Luxury Safari Glamping"],
    description: "Where untouched thorny scrubland meets the turquoise ocean. Yala is the kingdom of the Sri Lankan leopard (Panthera pardus kotiya), spotted deer, wild boar, and radiant birdlife.",
    bestSeason: "Peak Season: February to July"
  },
  {
    id: "galle-fort",
    name: "Galle Fort & Southern Coast",
    tagline: "17th-Century Living Dutch Heritage",
    region: "Southern Coast",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80",
    highlights: ["UNESCO Fortress Ramparts", "Historic Lighthouse Sunset", "Artisan Boutiques & Gem Ateliers", "Colonial Oceanfront Bistros"],
    description: "A living colonial fortress where European cobblestone lanes meet crashing Indian Ocean waves. Wandering through Galle Fort reveals charming art galleries, gelato cafes, and sunset views.",
    bestSeason: "Peak Season: November to April"
  },
  {
    id: "mirissa",
    name: "Mirissa & Southern Beaches",
    tagline: "Turquoise Bays & Majestic Blue Whales",
    region: "Southern Coast",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Blue Whale & Dolphin Catamaran Tours", "Coconut Tree Hill", "Secret Beach Coves", "Sunset Beachfront Seafood"],
    description: "Golden palm-fringed arcs of warm sand, crystal clear waters, and one of the finest marine sanctuaries on earth to witness the world's largest creature: the Blue Whale.",
    bestSeason: "Peak Season: November to April"
  }
];
