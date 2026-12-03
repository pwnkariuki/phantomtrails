"use client";

import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Camera,
  Wind,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Destination } from "@/data/destinations";
import { useEffect, useState } from "react";
import LazyLoad from "@/components/lazy-load";

export default function TrailDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const [trail, setTrail] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/destinations")
      .then((response) => (response.ok ? response.json() : []))
      .then((data: Destination[]) => {
        if (!active) return;
        const found = (Array.isArray(data) ? data : []).find((item) => item.slug === slug) || null;
        setTrail(found);
        setLoading(false);
        if (!found) router.replace("/");
      })
      .catch(() => {
        if (active) {
          setLoading(false);
          router.replace("/");
        }
      });
    return () => {
      active = false;
    };
  }, [slug, router]);

  if (loading || !trail) return null;

  return (
    <div className="min-h-screen bg-[#05070A] text-slate-200">
      {/* Hero Section */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <LazyLoad height="100%" offset={100} once>
            <img
              src={trail.image}
              alt={trail.title}
              className="w-full h-full object-cover"
            />
          </LazyLoad>
          <div className="absolute inset-0 bg-gradient-to-b from-[#05070A]/60 via-transparent to-[#05070A]" />
        </motion.div>

        <div className="container mx-auto px-6 relative h-full flex flex-col justify-end pb-20 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-white/60 hover:text-[#2DD4BF] transition-colors mb-8 group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-xs font-display font-bold uppercase tracking-widest">
                All Hidden Trails
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Badge className="bg-[#2DD4BF]/20 text-[#2DD4BF] border-[#2DD4BF]/30 backdrop-blur-md uppercase tracking-[0.2em] px-4 py-1.5">
                {trail.category}
              </Badge>
              <span className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest">
                <MapPin className="h-3 w-3 text-[#F59E0B]" />
                Kenya
              </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tighter text-white uppercase leading-[0.85] mb-6">
              {trail.title.split(" ").map((word, i) => (
                <span
                  key={i}
                  className={
                    i === 1 ? "text-[#2DD4BF] italic font-light" : ""
                  }
                >
                  {word}{" "}
                </span>
              ))}
            </h1>

            <p className="text-xl text-white/80 max-w-2xl font-light leading-relaxed">
              {trail.fact}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-20">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              <div className="prose prose-invert max-w-none">
                <h2 className="text-3xl font-display font-bold text-white uppercase tracking-tight mb-8">
                  The Experience
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed font-light">
                  {trail.description}
                </p>
                <p className="text-lg text-slate-400 leading-relaxed font-light mt-6">
                  Every expedition to {trail.title} is designed to be a
                  transformative journey. We don&apos;t just show you the
                  location; we immerse you in its rhythm. From the first light
                  of dawn over the horizon to the cooling evening breeze, every
                  moment is curated to provide a cinematic perspective of
                  Kenya&apos;s natural majesty.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-10 rounded-[2rem] bg-white/[0.03] border border-white/10">
                  <Camera className="h-8 w-8 text-[#2DD4BF] mb-6" />
                  <h4 className="text-xl font-display font-bold text-white uppercase mb-4">
                    Visual Odyssey
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Professional photography support and guidance to capture the
                    elusive shadows and golden light of the trail.
                  </p>
                </div>
                <div className="p-10 rounded-[2rem] bg-white/[0.03] border border-white/10">
                  <Wind className="h-8 w-8 text-[#F59E0B] mb-6" />
                  <h4 className="text-xl font-display font-bold text-white uppercase mb-4">
                    Untamed Spirit
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Access to restricted areas and private conservancies where
                    the wild remains truly untouched by time.
                  </p>
                </div>
              </div>

              <div className="aspect-video rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
                <LazyLoad height="100%" offset={200} once>
                  <img
                    src={trail.image}
                    alt="Expedition view"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  />
                </LazyLoad>
              </div>
            </div>

            {/* Sidebar Stats */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-8">
                <div className="p-8 rounded-[2.5rem] bg-[#0A0D12] border border-white/10 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#2DD4BF]/5 blur-3xl rounded-full -mr-16 -mt-16" />
                  <h3 className="text-xl font-display font-bold text-white uppercase tracking-widest mb-8 border-b border-white/10 pb-4">
                    Trail Intelligence
                  </h3>

                  <div className="space-y-8">
                    {trail.details?.map((detail, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center"
                      >
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                          {detail.label}
                        </span>
                        <span className="text-white font-display font-bold tracking-tight uppercase">
                          {detail.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 space-y-4">
                    <Button className="w-full h-14 bg-[#2DD4BF] text-[#05070A] font-bold rounded-2xl hover:scale-[1.02] transition-transform shadow-xl">
                      Inquire About This Trail
                    </Button>
                    <p className="text-[9px] text-slate-500 text-center uppercase tracking-[0.2em] font-bold">
                      *Limited expeditions per season
                    </p>
                  </div>
                </div>

                <div className="p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-xl bg-white/5">
                      <Compass className="h-5 w-5 text-[#2DD4BF]" />
                    </div>
                    <h4 className="text-sm font-display font-bold text-white uppercase tracking-widest">
                      Phantom Guide
                    </h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    &ldquo;This trail is where I first felt the true silence of
                    the Rift. It&apos;s not just a place; it&apos;s a feeling of
                    being completely alone with the earth.&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
                      <LazyLoad height={32} offset={100} once>
                        <img
                          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/294a3e82-0792-4825-90ae-f7779c27ab8a/brian-phantom-b9bf070e-1777321624475.webp"
                          alt="Brian"
                          className="w-full h-full object-cover"
                        />
                      </LazyLoad>
                    </div>
                    <span className="text-[10px] text-white font-bold uppercase tracking-widest">
                      Brian, Head of Expeditions
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#0A0D12] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial-gradient from-[#2DD4BF]/5 to-transparent" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-7xl font-display font-bold text-white uppercase mb-8 leading-tight">
            Your Story Starts <br /> on the{" "}
            <span className="text-[#F59E0B] italic font-light">Phantom</span>{" "}
            Trail
          </h2>
          <Link href="/#contact">
            <Button
              size="lg"
              className="h-16 px-12 rounded-full bg-white text-[#05070A] font-bold text-lg hover:scale-105 transition-transform"
            >
              Join the Expedition
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
