"use client";

import { motion } from "framer-motion";
import { FileText, Compass, Camera, Scale } from "lucide-react";

const Terms = () => {
  return (
    <div className="pt-32 pb-24 bg-[#05070A] min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
            Terms of <span className="text-[#2DD4BF]">Service</span>
          </h1>
          <p className="text-slate-400 text-lg">
            The rules of the trail. Please read these carefully before embarking on your journey with us.
          </p>
        </motion.div>

        <div className="space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-6 text-[#2DD4BF]">
              <FileText className="h-6 w-6" />
              <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Acceptance of Terms</h2>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 text-slate-400 leading-relaxed">
              <p>
                By accessing this website, we assume you accept these terms and conditions. Do not continue to use Phantom Trails if you do not agree to take all of the terms and conditions stated on this page.
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6 text-[#2DD4BF]">
              <Camera className="h-6 w-6" />
              <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Intellectual Property</h2>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 text-slate-400 leading-relaxed space-y-4">
              <p>
                Unless otherwise stated, Phantom Trails and/or its licensors own the intellectual property rights for all material on Phantom Trails. All intellectual property rights are reserved. 
              </p>
              <p>You must not:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Republish material from Phantom Trails without credit</li>
                <li>Sell, rent or sub-license material from Phantom Trails</li>
                <li>Reproduce, duplicate or copy material from Phantom Trails</li>
              </ul>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6 text-[#2DD4BF]">
              <Compass className="h-6 w-6" />
              <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">User Responsibility</h2>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 text-slate-400 leading-relaxed space-y-4">
              <p>
                Phantom Trails shares locations and experiences for informational purposes. Adventure travel involves inherent risks. Users are responsible for their own safety and for adhering to &ldquo;Leave No Trace&rdquo; principles while visiting the locations mentioned on this site.
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6 text-[#2DD4BF]">
              <Scale className="h-6 w-6" />
              <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Governing Law</h2>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 text-slate-400 leading-relaxed">
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of the **Republic of Kenya** and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
