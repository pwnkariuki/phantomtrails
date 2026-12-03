"use client";

import { motion } from "framer-motion";
import LazyLoad from "@/components/lazy-load";

const IMAGES = [
  "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1523805081730-6144a778a660?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1527498406965-06bc2295bc0b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1534185798444-29ad9678853b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=800",
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-[#05070A]">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tighter mb-4 text-white uppercase">
            Visual <span className="text-[#2DD4BF] italic font-light">Stories</span>
          </h2>
          <p className="text-slate-500 text-base">Moments from the trail, captured away from the crowds.</p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.05 }}
              className="relative group overflow-hidden rounded-2xl bg-white/5 break-inside-avoid border border-white/5 shadow-2xl"
            >
              <LazyLoad height={300} offset={200} once>
                <img 
                  src={img} 
                  alt={`Gallery image ${idx}`}
                  className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-110"
                />
              </LazyLoad>
              <div className="absolute inset-0 bg-[#2DD4BF]/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
