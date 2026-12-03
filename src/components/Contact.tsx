"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Mail, MapPin, Phone, Instagram, Twitter, Youtube } from "lucide-react";

const Contact = () => {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const trail = String(data.get("trail") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Phantom Trails inquiry${trail ? `: ${trail}` : ""}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTrail: ${trail}\n\n${message}`
    );
    window.location.href = `mailto:brian@phantomtrails.com?subject=${subject}&body=${body}`;
    form.reset();
  };

  return (
    <section id="contact" className="py-24 bg-[#0F172A]/5 relative overflow-hidden">
      {/* Background Mist */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#2DD4BF]/3 to-transparent z-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/3"
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tighter mb-6 text-white leading-tight uppercase">
              Join the <span className="text-[#2DD4BF] italic font-light">Journey</span>
            </h2>
            <p className="text-slate-400/90 mb-12 text-base leading-relaxed">
              Ready to plan a quieter, wilder Kenya? Send an inquiry and Brian will reply personally.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-5 text-slate-300 group">
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-[#2DD4BF] group-hover:bg-[#2DD4BF]/10 transition-all">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="text-[13px] font-medium tracking-wide">brian@phantomtrails.com</span>
              </div>
              <div className="flex items-center gap-5 text-slate-300 group">
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-[#F59E0B] group-hover:bg-[#F59E0B]/10 transition-all">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-[13px] font-medium tracking-wide">Available on request</span>
              </div>
              <div className="flex items-center gap-5 text-slate-300 group">
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-white group-hover:bg-white/10 transition-all">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-[13px] font-medium tracking-wide">Nairobi, Kenya / The Wild</span>
              </div>
            </div>

            <div className="mt-16">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-6">Follow the trail</h3>
              <div className="flex gap-4">
                {[Instagram, Twitter, Youtube].map((Icon, i) => (
                  <a key={i} href="mailto:brian@phantomtrails.com" className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[#2DD4BF]/40 hover:text-[#2DD4BF] transition-all hover:-translate-y-1 shadow-xl">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:w-2/3"
          >
            <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/[0.08] p-8 md:p-14 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#2DD4BF]/5 blur-[100px] -mr-32 -mt-32 rounded-full" />
              
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 ml-1">Your Name</label>
                    <Input 
                      name="name"
                      placeholder="Ghost Traveler" 
                      required 
                      className="bg-white/5 border-white/[0.08] focus:border-[#2DD4BF]/50 h-12 rounded-xl text-white text-sm placeholder:text-slate-600 focus:bg-white/[0.07] transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 ml-1">Email Address</label>
                    <Input 
                      name="email"
                      type="email" 
                      placeholder="you@adventure.com" 
                      required 
                      className="bg-white/5 border-white/[0.08] focus:border-[#2DD4BF]/50 h-12 rounded-xl text-white text-sm placeholder:text-slate-600 focus:bg-white/[0.07] transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 ml-1">The Trail You Seek</label>
                  <Input 
                    name="trail"
                    placeholder="e.g. Maasai Mara Secret Spots" 
                    className="bg-white/5 border-white/[0.08] focus:border-[#2DD4BF]/50 h-12 rounded-xl text-white text-sm placeholder:text-slate-600 focus:bg-white/[0.07] transition-all"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 ml-1">Message</label>
                  <Textarea 
                    name="message"
                    placeholder="Tell me about your dream Kenyan adventure..." 
                    required 
                    className="bg-white/5 border-white/[0.08] focus:border-[#2DD4BF]/50 min-h-[140px] rounded-2xl py-4 text-white text-sm placeholder:text-slate-600 focus:bg-white/[0.07] transition-all"
                  />
                </div>
                <Button 
                  className="w-full h-14 bg-[#2DD4BF] hover:bg-[#2DD4BF]/90 text-[#05070A] font-bold rounded-2xl text-base shadow-[0_15px_30px_rgba(45,212,191,0.2)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Send Inquiry
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
