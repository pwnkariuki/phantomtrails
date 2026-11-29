"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("phantom-trails-consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("phantom-trails-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("phantom-trails-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-md z-[100]"
        >
          <div className="bg-[#0A0D12]/95 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl shadow-black/50">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-[#2DD4BF]/10 text-[#2DD4BF]">
                <Cookie className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-display font-bold text-lg mb-2">
                  Cookies & Shadows
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  We use shadows and digital trails (cookies) to enhance your
                  journey through Kenya&apos;s hidden gems. By continuing, you
                  agree to our tracking.
                </p>
              </div>
              <button
                onClick={() => setIsVisible(false)}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAccept}
                className="flex-1 bg-[#2DD4BF] text-[#05070A] py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#2DD4BF]/90 transition-all active:scale-95"
              >
                Accept Trails
              </button>
              <button
                onClick={handleDecline}
                className="px-6 py-3 border border-white/[0.1] text-slate-400 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/[0.05] hover:text-white transition-all active:scale-95"
              >
                Only Essential
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
