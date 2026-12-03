"use client";

import { motion } from "framer-motion";
import { Heart, CreditCard, ShieldCheck, ArrowRight, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import LazyLoad from "@/components/lazy-load";

const Support = () => {
  return (
    <div className="min-h-screen bg-[#05070A] pt-32 pb-20">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden mb-20 aspect-[21/9] flex items-center justify-center">
          <LazyLoad height="100%" offset={100} once>
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/294a3e82-0792-4825-90ae-f7779c27ab8a/support-hero-3a70b7dd-1777332177372.webp"
              alt="Support Phantom Trails"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
          </LazyLoad>
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-transparent" />
          <div className="relative z-10 text-center max-w-3xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="bg-[#2DD4BF]/10 text-[#2DD4BF] border-[#2DD4BF]/20 mb-6 uppercase tracking-[0.3em] font-display font-bold">
                Join the Mission
              </Badge>
              <h1 className="text-5xl md:text-7xl font-display font-normal text-white uppercase tracking-tighter mb-6">
                Support the <span className="text-[#2DD4BF] italic">Phantom</span>
              </h1>
              <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed">
                Your contributions help us document Kenya&apos;s most elusive trails and support the local communities we encounter along the way.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Why Support Us */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-display text-white uppercase mb-8">Where your support goes</h2>
            <div className="space-y-8">
              {[
                {
                  icon: Heart,
                  title: "Community Impact",
                  desc: "Direct support to the local guides and remote villages that make our adventures possible."
                },
                {
                  icon: ShieldCheck,
                  title: "Trail Preservation",
                  desc: "Initiatives to map and protect hidden trails from environmental degradation."
                },
                {
                  icon: ArrowRight,
                  title: "Quality Documentation",
                  desc: "Equipment and resources to bring high-quality visual stories from the wild to your screen."
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-[#2DD4BF] group-hover:bg-[#2DD4BF] group-hover:text-[#05070A] transition-all duration-500">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-white font-display uppercase tracking-wider mb-2">{item.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Donation Methods */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#2DD4BF]/5 blur-[100px] rounded-full -mr-32 -mt-32" />
            
            <h2 className="text-3xl font-display text-white uppercase mb-10 relative z-10">Donation Methods</h2>
            
            <div className="space-y-8 relative z-10">
              {/* MPESA */}
              <div className="p-8 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Smartphone className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-display font-bold uppercase tracking-widest text-lg">Lipa Na M-PESA</h3>
                    <p className="text-emerald-500/70 text-xs font-bold uppercase tracking-widest">Available in Kenya</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-emerald-500/10">
                    <span className="text-slate-400 text-sm">Till Number</span>
                    <span className="text-white font-display text-xl tracking-widest">5923841</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-emerald-500/10">
                    <span className="text-slate-400 text-sm">Account Name</span>
                    <span className="text-white font-sans text-sm uppercase">Phantom Trails</span>
                  </div>
                </div>
                <p className="mt-6 text-xs text-slate-500 leading-relaxed italic">
                  * Go to Lipa na M-PESA, select Buy Goods & Services, enter the Till Number above.
                </p>
              </div>

              {/* International */}
              <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.08] opacity-60">
                <div className="flex items-center gap-4 mb-4">
                  <CreditCard className="text-[#2DD4BF] w-6 h-6" />
                  <h3 className="text-white font-display font-bold uppercase tracking-widest text-lg">International</h3>
                </div>
                <p className="text-slate-500 text-sm italic">
                  International donation methods (PayPal, Stripe) are coming soon. Join our newsletter to be notified.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Support;
