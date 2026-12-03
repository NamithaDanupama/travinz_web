export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  location?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "maas-zayan",
    name: "Maas Zayan Gunawijaya",
    role: "Co-Founder & Managing Director",
    bio: "Passionate about authentic Sri Lankan hospitality and bespoke itinerary curation. Leads ground operations and quality assurance across our private fleet and luxury stays.",
    location: "Colombo, Sri Lanka",
  },
  {
    id: "pradeep-rajapaksha",
    name: "Pradeep Rajapaksha",
    role: "Co-Founder & Head of International Relations",
    bio: "Spearheading our European partnerships and international client concierge. Dedicated to ensuring global standards of comfort and punctuality for discerning European travelers.",
    location: "Munich, Germany / Colombo",
  },
  {
    id: "hafsa-hussain",
    name: "Hafsa Hussain",
    role: "Secretary & Travel Operations Coordinator",
    bio: "Overseeing seamless itinerary logistics, train ticket allocations, hotel liaisons, and 24/7 guest communications from arrival to departure.",
    location: "Colombo, Sri Lanka",
  },
];
