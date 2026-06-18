"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 pt-28 pb-16 overflow-hidden z-10"
    >
      <motion.div
        className="max-w-5xl text-center flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Luxury Over-Title Badge */}
        <motion.div 
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[10px] md:text-xs font-display tracking-[0.25em] text-primary uppercase mb-8"
          variants={itemVariants}
        >
          <span>THE FUTURISM OF SUSTAINABILITY</span>
        </motion.div>

        {/* Dynamic Bold Typography Title */}
        <motion.h1 
          className="text-4xl sm:text-6xl md:text-8xl font-black font-display text-white leading-[1.05] tracking-tight max-w-4xl uppercase"
          variants={itemVariants}
        >
          Powering Tomorrow <br />
          With Clean <span className="solar-gradient drop-shadow-[0_0_35px_rgba(255,167,38,0.25)]">Solar Energy</span>
        </motion.h1>

        {/* Premium Subtitle Description */}
        <motion.p 
          className="text-sm sm:text-base md:text-xl text-zinc-400 font-body max-w-2xl mt-8 leading-relaxed font-light"
          variants={itemVariants}
        >
          Smart Solar Solutions For Homes, Businesses & Industries. Reimagined with state-of-the-art WebGL interfaces, custom cells, and zero-compromise designs.
        </motion.p>

        {/* Interactive Call to Actions */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-5 mt-10 justify-center items-center w-full sm:w-auto"
          variants={itemVariants}
        >
          <Magnetic strength={0.25}>
            <button
              onClick={() => handleScrollTo("#contact")}
              className="px-8 py-4 bg-primary text-black rounded-full font-display text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(255,167,38,0.4)] transition-all duration-500 scale-100 active:scale-95 block"
            >
              Get Free Quote
            </button>
          </Magnetic>
          
          <Magnetic strength={0.2}>
            <button
              onClick={() => handleScrollTo("#services")}
              className="px-8 py-4 border border-white/10 rounded-full font-display text-xs text-white uppercase tracking-widest hover:border-primary/40 hover:bg-white/5 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-500 scale-100 active:scale-95 block"
            >
              Explore Services
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Floating Animated Scroll Down Guide */}
      <motion.div 
        className="absolute bottom-8 flex flex-col items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
        onClick={() => handleScrollTo("#services")}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 0.7, y: 0 }}
        transition={{ delay: 2.0, duration: 0.6 }}
      >
        <span className="text-[10px] tracking-[0.2em] font-display uppercase text-zinc-500">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
