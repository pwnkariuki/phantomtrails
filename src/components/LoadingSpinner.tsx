"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useLoading } from "@/context/LoadingContext";

const LoadingSpinner = () => {
  const { isLoading } = useLoading();

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#05070A]/90 backdrop-blur-xl"
        >
          <div className="relative flex flex-col items-center">
            {/* Animated Glow Orbs */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-20 bg-[#2DD4BF]/20 blur-[100px] rounded-full"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -inset-20 bg-[#F59E0B]/10 blur-[120px] rounded-full"
            />

            {/* Spinner Core */}
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="relative z-10"
              >
                <Loader2 className="size-16 text-[#2DD4BF] stroke-[1.5]" />
              </motion.div>

              {/* Inner Pulse */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [0.8, 1.2, 0.8],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="size-4 bg-[#F59E0B] rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 flex flex-col items-center"
            >
              <span className="text-[#2DD4BF] font-display font-bold text-[10px] uppercase tracking-[0.5em] text-glow-teal">
                Phantom Trail
              </span>
              <span className="text-white/20 font-sans text-[9px] uppercase tracking-widest mt-2">
                Syncing with the wild...
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingSpinner;
