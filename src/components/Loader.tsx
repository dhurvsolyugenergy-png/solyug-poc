"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

export default function Loader({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const intervalTime = 20;
    const steps = duration / intervalTime;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      const nextProgress = Math.min(
        100,
        Math.floor((stepCount / steps) * 100 + Math.random() * 2)
      );

      setProgress(nextProgress);

      if (stepCount >= steps || nextProgress >= 100) {
        clearInterval(timer);
        setProgress(100);
        setTimeout(() => {
          setIsDone(true);
          if (onComplete) onComplete();
        }, 500); // Hold at 100% for brief second
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 bg-[#050505] z-[999999] flex flex-col justify-between p-8 md:p-16 select-none cursor-none"
          initial={{ y: 0 }}
          exit={{ 
            y: "-100%", 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Top Info */}
          <div className="flex justify-between items-center text-xs md:text-sm tracking-[0.2em] text-zinc-500 uppercase font-display">
            <span>SOLYUG ENERGY © 2026</span>
            <span>PREMIUM ECO SYSTEMS</span>
          </div>

          {/* Centered Graphic and Info */}
          <div className="flex flex-col items-center justify-center gap-6 self-center my-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center"
            >
              <Logo className="scale-125 md:scale-150" />
            </motion.div>
            <motion.p
              className="text-xs text-zinc-500 tracking-[0.25em] text-center font-body max-w-xs mt-4 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.4 }}
            >
              Initializing immersive solar-grid systems & premium core components.
            </motion.p>
          </div>

          {/* Bottom Counters */}
          <div className="flex justify-between items-end border-t border-zinc-900 pt-6">
            <div className="flex flex-col text-xs text-zinc-500 tracking-wider">
              <span>LOADING SIMULATIONS</span>
              <span className="text-primary mt-1 font-mono tracking-widest">
                [ {progress.toString().padStart(3, "0")}% ]
              </span>
            </div>
            
            <div className="overflow-hidden font-display leading-none">
              <motion.span 
                className="text-7xl sm:text-9xl md:text-[10rem] font-bold text-gradient inline-block"
                key={progress}
                initial={{ y: "20%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.1 }}
              >
                {progress}
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
