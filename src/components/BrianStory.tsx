"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Instagram, Mail, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import LazyLoad from "@/components/lazy-load";

const BrianStory = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#05070A] overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#2DD4BF]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#F59E0B]/5 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-12 group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span className="text-xs font-display font-bold uppercase tracking-widest">Return to Trails</span>
        </Link>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-12"
          >
            <div>
              <span className="text-[#2DD4BF] text-xs font-display font-bold uppercase tracking-[0.3em] mb-4 block">Chronicles of the Shadow</span>
              <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tighter text-white uppercase leading-[0.85] mb-8">
                The Man <br /> Behind <span className="text-[#F59E0B] italic font-light">Phantom</span>
              </h1>
              <p className="text-xl text-slate-300 font-light leading-relaxed max-w-xl">
                Born in the shadow of Mount Kenya, Brian grew up hearing the whispers of the wild. Today, he is the silent guide for those who seek the true spirit of the Kenyan frontier.
              </p>
            </div>

            <div className="space-y-8 text-slate-400 leading-relaxed font-sans text-lg">
              <p>
                My journey didn&apos;t start in a travel agency. It started in the dusty backroads of the Rift Valley, in the quiet corners of the Maasai Mara where the tourists don&apos;t go, and in the ancient ruins of the coast that tell stories of a thousand years.
              </p>
              <p>
                Phantom Trails isn&apos;t just a business for me. It&apos;s a mission to preserve the mystery of Kenya. We live in an age where everything is mapped, reviewed, and photographed to death. I want to give you back the feeling of true discovery.
              </p>
              <blockquote className="border-l-2 border-[#2DD4BF] pl-8 py-4 my-10 italic text-2xl text-white font-display">
                &ldquo;The wild doesn&apos;t speak in shouts; it whispers. You have to be quiet enough to hear it.&rdquo;
              </blockquote>
              <p>
                I have spent my life building relationships with the people who call these wild places home. From the elders in the Mara to the fishermen in Lamu, these are the people who hold the keys to the hidden trails. When you travel with me, you aren&apos;t a client; you&apos;re an initiate into a secret Kenya.
              </p>
            </div>

            <div className="pt-8 flex flex-wrap gap-8">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-white/5 border border-white/10">
                  <Mail className="h-5 w-5 text-[#2DD4BF]" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Direct Inquiry</p>
                  <p className="text-white font-medium">brian@phantomtrails.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-white/5 border border-white/10">
                  <Instagram className="h-5 w-5 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Live Updates</p>
                  <p className="text-white font-medium">@phantomtrails</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden aspect-[3/4] border border-white/10 shadow-2xl">
              <LazyLoad height="100%" offset={200} once>
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/294a3e82-0792-4825-90ae-f7779c27ab8a/brian-portrait-deep-3085ac5f-1777331154628.webp" 
                  alt="Brian Portrait" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </LazyLoad>
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-transparent" />
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-10 -left-10 bg-[#0A0D12] border border-white/10 p-8 rounded-3xl shadow-2xl z-20 max-w-[240px]">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-display font-bold text-[#2DD4BF]">15+</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest leading-tight">Years in the <br /> Shadow</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-display font-bold text-[#F59E0B]">400+</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest leading-tight">Hidden Trails <br /> Uncovered</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-10 -right-10 w-48 h-48 border border-[#2DD4BF]/20 rounded-full animate-pulse" />
            <div className="absolute top-1/2 -right-20 w-80 h-80 bg-[#2DD4BF]/5 blur-[100px] rounded-full pointer-events-none" />
          </motion.div>
        </div>

        {/* Secondary Story Section */}
        <div className="mt-48">
          <div className="grid lg:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/10 hover:border-[#2DD4BF]/30 transition-colors group"
            >
              <div className="p-4 rounded-2xl bg-[#2DD4BF]/10 w-fit mb-8 group-hover:bg-[#2DD4BF]/20 transition-colors">
                <MapPin className="h-6 w-6 text-[#2DD4BF]" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-tighter">The Philosophy</h3>
              <p className="text-slate-400 font-light">
                We don&apos;t do mass tourism. Every trip is hand-crafted based on the seasons, the movement of the animals, and the energy of the land.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/10 hover:border-[#F59E0B]/30 transition-colors group"
            >
              <div className="p-4 rounded-2xl bg-[#F59E0B]/10 w-fit mb-8 group-hover:bg-[#F59E0B]/20 transition-colors">
                <Sparkles className="h-6 w-6 text-[#F59E0B]" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-tighter">The Ethics</h3>
              <p className="text-slate-400 font-light">
                Conservation isn&apos;t a buzzword; it&apos;s our survival. We partner with local conservancies to ensure our presence leaves only footprints.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/10 hover:border-white/30 transition-colors group"
            >
              <LazyLoad height={200} offset={100} once>
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/294a3e82-0792-4825-90ae-f7779c27ab8a/brian-adventure-shot-ad7df8b9-1777331154857.webp" 
                  alt="Story image" 
                  className="w-full aspect-video object-cover rounded-2xl mb-8"
                />
              </LazyLoad>
              <h3 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-tighter">The Future</h3>
              <p className="text-slate-400 font-light">
                We are expanding our reach to even more remote areas of Northern Kenya, where the silence is absolute and the adventure is real.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="mt-48 text-center">
           <h2 className="text-4xl md:text-6xl font-display font-bold text-white uppercase mb-12">Ready to follow <span className="text-[#2DD4BF] italic font-light">The Trail?</span></h2>
           <Link href="/#contact">
             <Button size="lg" className="h-16 px-12 rounded-full bg-[#2DD4BF] text-[#05070A] font-bold text-lg hover:scale-105 transition-transform">
               Book Your Expedition
             </Button>
           </Link>
        </div>
      </div>
    </div>
  );
};

export default BrianStory;
