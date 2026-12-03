"use client";

import { motion } from "framer-motion";
import { Sparkles, Users, Globe } from "lucide-react";
const Partnerships = () => {
  return (
    <section id="partnerships" className="relative py-32 bg-[#05070A] overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}} />

      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#2DD4BF]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#F59E0B]/5 blur-[120px] rounded-full" />
      </div>

      {/* Header Container */}
      <div className="container mx-auto px-6 relative z-10 mb-20">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#2DD4BF] text-[10px] uppercase tracking-[0.5em] font-display font-bold mb-4 block">Partnerships</span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-normal text-white mb-6 tracking-tight uppercase">
              Work With <span className="text-[#2DD4BF] italic">Us</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base leading-relaxed font-light">
              We don&apos;t claim endorsements we haven&apos;t earned. Phantom Trails is an independent studio; when we partner with a conservancy, guide, or community, we name them directly in the stories we publish.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Creative CTA Card Container */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative max-w-5xl mx-auto overflow-hidden rounded-[3rem] p-1 group"
        >
          {/* Animated Border Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#2DD4BF]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          
          <div className="relative bg-[#0A0D12] border border-white/10 rounded-[2.9rem] p-12 md:p-20 overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <filter id="noise">
                  <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                </filter>
                <rect width="100%" height="100%" filter="url(#noise)" />
              </svg>
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                  <div className="p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Sparkles className="h-5 w-5 text-[#2DD4BF]" />
                  </div>
                  <span className="text-white/60 text-xs font-display font-bold uppercase tracking-widest">Partnership Program</span>
                </div>
                <h3 className="text-3xl md:text-5xl lg:text-6xl font-display font-normal text-white mb-6 uppercase leading-tight">
                  Build the <span className="text-[#2DD4BF] italic">Future</span> of Exploration
                </h3>
                <p className="text-slate-400 text-lg mb-10 font-light leading-relaxed">
                  We&apos;re looking for partners who value heritage, conservation, and the raw spirit of Kenya.
                </p>
                
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-8 opacity-60">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-tighter">Community First</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-tighter">Global Impact</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-[#2DD4BF]/20 blur-3xl rounded-full scale-150 group-hover:bg-[#2DD4BF]/30 transition-colors" />
                <button 
                  className="relative h-24 w-24 md:h-32 md:w-32 rounded-full bg-[#2DD4BF] text-[#05070A] hover:bg-white hover:scale-110 transition-all duration-500 font-display font-bold text-[10px] uppercase tracking-[0.2em] leading-tight flex flex-col items-center justify-center"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Join <br /> Us
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partnerships;
