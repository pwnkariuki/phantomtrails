"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { MapPin, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import LazyLoad from "@/components/lazy-load";
import type { Destination } from "@/data/destinations";

const CATEGORIES = ["All", "Wildlife", "Hiking", "Beaches", "Culture", "Road Trips"];

const Destinations = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [destinations, setDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    fetch("/api/destinations")
      .then((response) => (response.ok ? response.json() : []))
      .then((data: Destination[]) => setDestinations(Array.isArray(data) ? data : []))
      .catch(() => setDestinations([]));
  }, []);

  const filteredDestinations = activeFilter === "All"
    ? destinations
    : destinations.filter((dest) => dest.category === activeFilter);

  return (
    <section id="destinations" className="py-24 bg-[#0F172A]/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl lg:text-7xl mb-4 font-display font-extrabold tracking-tighter text-white uppercase">
              Hidden <span className="text-[#2DD4BF] italic font-light">Trails</span>
            </h2>
            <p className="text-slate-400 text-base max-w-lg leading-relaxed">Handpicked places across Kenya—from quiet conservancies to coastlines most travelers never reach.</p>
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
