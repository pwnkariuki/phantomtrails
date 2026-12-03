"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Instagram, ArrowRight } from "lucide-react";
import Link from "next/link";
import LazyLoad from "@/components/lazy-load";

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#05070A]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/[0.08] aspect-[4/5] shadow-2xl">
              <LazyLoad height="100%" offset={200} once>
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/294a3e82-0792-4825-90ae-f7779c27ab8a/brian-phantom-b9bf070e-1777321624475.webp" 
                  alt="Brian the Phantom Traveler" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100"
                />
              </LazyLoad>
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070A]/90 via-transparent to-transparent" />
            </div>
            
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t border-l border-[#2DD4BF]/30 rounded-tl-3xl" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b border-r border-[#F59E0B]/30 rounded-br-3xl" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-12 -left-12 w-48 h-48 border border-white/5 rounded-full"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:w-1/2"
          >
            <span className="text-[#2DD4BF] font-display font-bold tracking-[0.2em] text-[11px] uppercase mb-4 block opacity-80">Meet Your Guide</span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl mb-8 leading-[1.1] font-display font-extrabold tracking-tighter text-white">Brian: Uncovering <span className="text-[#F59E0B] italic font-light">Hidden Kenya</span></h2>
            
            <div className="space-y-6 text-slate-400/90 text-[15px] leading-relaxed max-w-xl font-sans">
              <p>
                I&apos;m not a typical tour guide. I&apos;m the quiet presence on misty savannas, the steady trekker on mountain slopes, and the sunset chaser on the shores of Lamu.
              </p>
              <p>
                Phantom Trails was born from a desire to show the side of Kenya most travelers miss. Beyond busy parks and familiar routes lie trails that still hum with old stories and untouched beauty.
              </p>
              <p>
                Whether it&apos;s a leopard&apos;s call after dark or the silence of the Rift Valley at dawn, I&apos;ll lead you into the heart of the wild—respectfully, and at its pace.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-8">
              <Link href="/brian-story">
                <Button size="lg" className="rounded-full bg-white text-[#05070A] hover:bg-slate-200 px-8 h-12 text-sm font-bold shadow-xl transition-all hover:scale-105 active:scale-95">
                  Read My Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a 
                href="mailto:brian@phantomtrails.com" 
                className="flex items-center gap-3 text-slate-300 hover:text-[#2DD4BF] transition-all group"
              >
                <div className="p-3 rounded-full bg-white/5 border border-white/[0.08] group-hover:border-[#2DD4BF]/40 transition-all">
                  <Instagram className="h-4 w-4" />
                </div>
                <span className="text-xs font-bold tracking-widest uppercase opacity-80 group-hover:opacity-100">Email Brian</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
