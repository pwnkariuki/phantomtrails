"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { MapPin, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import LazyLoad from "react-lazyload";

const CATEGORIES = ["All", "Wildlife", "Hiking", "Beaches", "Culture", "Road Trips"];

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

const Destinations = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredDestinations = activeFilter === "All" 
    ? DESTINATIONS 
    : DESTINATIONS.filter(dest => dest.category === activeFilter);

  return (
    <section id="destinations" className="py-24 bg-[#0F172A]/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl lg:text-7xl mb-4 font-display font-extrabold tracking-tighter text-white uppercase">
              Hidden <span className="text-[#2DD4BF] italic font-light">Trails</span>
            </h2>
            <p className="text-slate-400 text-base max-w-lg leading-relaxed">Curated spots across Kenya that define the Phantom experience.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeFilter === cat 
                  ? "bg-[#2DD4BF] text-[#05070A] shadow-[0_0_15px_rgba(45,212,191,0.2)]" 
                  : "bg-white/5 text-slate-500 hover:bg-white/10 hover:text-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredDestinations.map((dest) => (
              <Link 
                href={`/trails/${dest.slug}`}
                key={dest.id}
                className={`relative group overflow-hidden rounded-[2rem] border border-white/[0.05] block ${
                  dest.size === "large" ? "lg:col-span-2 aspect-[16/9]" : "aspect-square"
                }`}
              >
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full"
                >
                  <LazyLoad height="100%" offset={200} once>
                    <img 
                      src={dest.image} 
                      alt={dest.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                  </LazyLoad>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 phantom-mist" />

                  <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex justify-between items-end">
                      <div>
                        <Badge className="bg-[#2DD4BF]/10 text-[#2DD4BF] border-[#2DD4BF]/20 mb-3 text-[10px] font-bold uppercase tracking-widest rounded-full px-3">
                          {dest.category}
                        </Badge>
                        <h3 className="text-2xl md:text-3xl text-white font-display font-extrabold mb-1 tracking-tighter uppercase">{dest.title}</h3>
                        <div className="flex items-center text-slate-400 text-[13px]">
                          <MapPin className="h-3 w-3 mr-1.5 text-[#F59E0B] opacity-80" />
                          {dest.fact}
                        </div>
                      </div>
                      <div className="p-4 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white transform rotate-45 group-hover:rotate-0 transition-all duration-500 shadow-2xl">
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Destinations;
