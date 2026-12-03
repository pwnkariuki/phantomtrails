"use client";

import { motion } from "framer-motion";
import { Shield, Eye, Lock, Globe } from "lucide-react";

const Privacy = () => {
  return (
    <div className="pt-32 pb-24 bg-[#05070A] min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
            Privacy <span className="text-[#2DD4BF]">Policy</span>
          </h1>
          <p className="text-slate-400 text-lg">
            How we protect your shadows and digital footprint while you explore the trails.
          </p>
        </motion.div>

        <div className="space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-6 text-[#2DD4BF]">
              <Shield className="h-6 w-6" />
              <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Introduction</h2>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 text-slate-400 leading-relaxed space-y-4">
              <p>
                At Phantom Trails, accessible from phantomtrails.com, one of our main priorities is the privacy of our visitors. 
                This Privacy Policy document contains types of information that is collected and recorded by Phantom Trails and how we use it.
              </p>
              <p>
                If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at brian@phantomtrails.com.
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6 text-[#2DD4BF]">
              <Eye className="h-6 w-6" />
              <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Information We Collect</h2>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 text-slate-400 leading-relaxed space-y-4">
              <p>
                The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Email address and name (when you send an inquiry through the contact form)</li>
                <li>Log Files: We follow a standard procedure of using log files. These files log visitors when they visit websites.</li>
                <li>Cookies and Web Beacons: Like any other website, Phantom Trails uses &apos;cookies&apos;. These cookies are used to store information including visitors&apos; preferences.</li>
              </ul>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6 text-[#2DD4BF]">
              <Lock className="h-6 w-6" />
              <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Data Protection</h2>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 text-slate-400 leading-relaxed space-y-4">
              <p>
                We process your data in compliance with the **Kenya Data Protection Act (2019)**. Your information is stored securely and never sold to third-party entities. We only use your data to:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Provide, operate, and maintain our website</li>
                <li>Improve, personalize, and expand our website</li>
                <li>Understand and analyze how you use our website</li>
                <li>Develop new products, services, features, and functionality</li>
                <li>Reply to your inquiries</li>
              </ul>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6 text-[#2DD4BF]">
              <Globe className="h-6 w-6" />
              <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Third Party Policies</h2>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 text-slate-400 leading-relaxed space-y-4">
              <p>
                Phantom Trails&apos; Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
