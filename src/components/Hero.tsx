"use client";

import { useState, useEffect, Fragment } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { Play, Compass, ArrowRight } from "lucide-react";
import Image from "next/image";

const HERO_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1920",
    title: [
      { text: "UNFOLD THE " },
      { text: "PHANTOM", accent: true, breakBefore: true },
      { text: "TRAIL" },
    ],
    description:
      "Curated journeys through Kenya's lesser-known corridors—where thoughtful comfort meets the raw, untamed heartbeat of the wild.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=1920",
    title: [
      { text: "ASCEND THE " },
      { text: "HIDDEN", accent: true, breakBefore: true },
      { text: "PEAKS" },
    ],
    description:
      "High-altitude moorlands wrapped in mist. Discover the silent giants of the Aberdares and beyond.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&q=80&w=1920",
    title: [
      { text: "WITNESS THE " },
      { text: "MIDNIGHT", accent: true, breakBefore: true },
      { text: "HUNT" },
    ],
    description:
      "The Mara under silver moonlight—a theater of shadows where ancient rhythms still rule the night.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1920",
    title: [
      { text: "TRACING THE " },
      { text: "SILENT", accent: true, breakBefore: true },
      { text: "WATERS" },
    ],
    description:
      "Untouched falls and hidden rivers. Follow the flow to Kenya's most pristine sanctuaries.",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{ y: y1 }}
          >
            <Image
              src={slide.image}
              alt="Kenyan Adventure"
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#05070A]/80 via-[#05070A]/40 to-[#05070A] z-10" />
      </div>

      {/* Mist Overlay */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <motion.div
          animate={{
            x: [0, 50, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-1/4 w-[150%] h-[50%] bg-[#2DD4BF]/5 blur-[120px] rounded-full"
        />
      </div>

      {/* Hero Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-30 text-center px-4 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-[#2DD4BF]/20 blur-2xl rounded-full scale-150 animate-pulse" />
            <Compass className="h-12 w-12 text-[#2DD4BF] relative z-10 animate-[spin_10s_linear_infinite]" />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1
              className="text-5xl md:text-8xl lg:text-9xl font-display font-normal mb-6 text-white leading-[0.85] tracking-tighter"
            >
              {slide.title.map((part, index) => (
                <Fragment key={index}>
                  {part.breakBefore && index > 0 && <br />}
                  <span
                    className={
                      part.accent
                        ? "text-[#2DD4BF] text-glow-teal italic font-light"
                        : undefined
                    }
                  >
                    {part.text}
                  </span>
                </Fragment>
              ))}
            </h1>

            <p className="text-base md:text-xl text-slate-300/80 mb-12 max-w-2xl mx-auto leading-relaxed font-sans font-light">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-24 md:mb-0"
        >
          <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="group relative w-full sm:w-64 px-10 py-4 bg-[#2DD4BF] text-[#05070A] font-display font-bold text-xs uppercase tracking-widest rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(45,212,191,0.3)]">
            <span className="relative z-10 flex items-center justify-center gap-2">
              Plan Your Trail <ArrowRight className="h-4 w-4" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>

          <button onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })} className="group relative w-full sm:w-64 px-10 py-4 bg-transparent border border-white/20 text-white font-display font-bold text-xs uppercase tracking-widest rounded-full overflow-hidden transition-all duration-300 hover:border-[#2DD4BF]/50 hover:scale-105">
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Play className="h-3 w-3 fill-white group-hover:fill-[#2DD4BF] group-hover:text-[#2DD4BF] transition-colors" />
              View Gallery
            </span>
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-30 text-white/40 cursor-pointer group"
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[9px] uppercase tracking-[0.6em] font-display font-bold group-hover:text-[#2DD4BF] transition-colors">
            Unveil the Wild
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent group-hover:from-[#2DD4BF] transition-colors" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
