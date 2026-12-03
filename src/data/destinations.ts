export interface DestinationDetail {
  label: string;
  value: string;
}

export interface Destination {
  id: number;
  slug: string;
  title: string;
  category: string;
  image: string;
  fact: string;
  size: string;
  description: string;
  details: DestinationDetail[];
}

export const DESTINATIONS: Destination[] = [
  {
    id: 1,
    slug: "maasai-mara",
    title: "Maasai Mara",
    category: "Wildlife",
    image: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&q=80&w=1200",
    fact: "Home to the Great Migration",
    size: "large",
    description: "The crown jewel of Kenya's wildlife conservation. A land where the horizon never ends and the spirit of the wild runs free. Tracing the phantom steps of the big cats across the golden savannas.",
    details: [
      { label: "Best Time", value: "July - October" },
      { label: "Experience", value: "Midnight Game Drives" },
      { label: "Stay", value: "Hidden Luxury Camps" }
    ]
  },
  {
    id: 2,
    slug: "mount-kenya",
    title: "Mount Kenya",
    category: "Hiking",
    image: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=1200",
    fact: "Africa's second highest peak",
    size: "small",
    description: "Ascend through ancient forests into the realm of clouds. Mount Kenya offers technical climbs and serene moorland treks, far from the commercial crowds of Kilimanjaro.",
    details: [
      { label: "Elevation", value: "5,199m" },
      { label: "Routes", value: "Sirimon, Chogoria" },
      { label: "Level", value: "Intermediate to Pro" }
    ]
  },
  {
    id: 3,
    slug: "diani-beach",
    title: "Diani Beach",
    category: "Beaches",
    image: "https://images.unsplash.com/photo-1534185798444-29ad9678853b?auto=format&fit=crop&q=80&w=1200",
    fact: "Pristine white sands & turquoise waters",
    size: "small",
    description: "The silver coast where the Indian Ocean whispers secrets to the shore. Diani is a sanctuary of coral reefs, kiting winds, and moonlit beach dinners.",
    details: [
      { label: "Vibe", value: "Tropical Zen" },
      { label: "Activities", value: "Diving, Kitesurfing" },
      { label: "Secret", value: "The Sandbar at Low Tide" }
    ]
  },
  {
    id: 4,
    slug: "rift-valley",
    title: "Rift Valley",
    category: "Road Trips",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200",
    fact: "Breathtaking geological wonders",
    size: "large",
    description: "A scar on the earth that birthed humanity. The Great Rift Valley is a playground of crater lakes, steam vents, and panoramic escarpments that defy imagination.",
    details: [
      { label: "Drive", value: "Escarpment Road" },
      { label: "Lakes", value: "Naivasha, Nakuru, Bogoria" },
      { label: "Highlight", value: "Hell's Gate Gorges" }
    ]
  },
  {
    id: 5,
    slug: "lamu-island",
    title: "Lamu Island",
    category: "Culture",
    image: "https://images.unsplash.com/photo-1527498406965-06bc2295bc0b?auto=format&fit=crop&q=80&w=1200",
    fact: "Kenya's oldest living town",
    size: "small",
    description: "Step back in time where donkeys rule the narrow streets and dhows sail by the moon. Lamu is a living museum of Swahili culture and architectural mastery.",
    details: [
      { label: "History", value: "14th Century" },
      { label: "Transport", value: "Dhows & Donkeys" },
      { label: "Must Do", value: "Sunset Sail" }
    ]
  },
  {
    id: 6,
    slug: "wild-encounters",
    title: "Wild Encounters",
    category: "Wildlife",
    image: "https://images.unsplash.com/photo-1523805081730-6144a778a660?auto=format&fit=crop&q=80&w=1200",
    fact: "Close-up with the elusive predators",
    size: "small",
    description: "For those who seek more than just a sighting. We go where the trackers go, learning the language of the bush and witnessing the raw drama of survival.",
    details: [
      { label: "Focus", value: "Apex Predators" },
      { label: "Method", value: "Bush Tracking" },
      { label: "Ethos", value: "Respect the Distance" }
    ]
  }
];
