"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import LazyScene from "./LazyScene";

// Dynamically import the heavy R3F Globe component with SSR disabled
const AboutGlobe = dynamic(() => import("./AboutGlobe"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[350px] sm:h-[450px] md:h-[550px] flex items-center justify-center bg-[#050505]/40 glass rounded-full max-w-md mx-auto aspect-square">
      <span className="text-xs uppercase tracking-widest text-zinc-500 font-display animate-pulse">
        Initializing 3D Globe...
      </span>
    </div>
  ),
});

const timeline = [
  { year: "2015", event: "Genesis & Seed Stage", desc: "Solyug founded with a core mission: making clean solar energy efficient, accessible, and premium." },
  { year: "2018", event: "1000+ Active Commissionings", desc: "Established domestic authority, managing over 1,000 grids for private estates and local farms." },
  { year: "2021", event: "Industrial Grid Expansion", desc: "Scaled technology models to fuel major manufacturing centers, microgrids, and factories." },
  { year: "2025", event: "Global Solar Leader Status", desc: "Recognized as a premier developer in smart grids, energy storage systems, and premium eco-tech." },
];

export default function AboutUs() {
  return (
    <section id="about-us" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Core Narrative & Storytelling */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs font-display tracking-[0.25em] text-primary uppercase">
              ABOUT SOLYUG
            </span>
            
            <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-white mt-4 mb-8">
              Unlocking the Sun&apos;s Infinite Potential
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 font-body font-light leading-relaxed mb-12 max-w-xl">
              We design and construct premium eco-energy ecosystems that blend high-performance engineering with absolute aesthetic elegance. Inspired by high-end design houses, we believe solar systems should be as beautiful as they are functional.
            </p>

            {/* Vertical timeline details */}
            <div className="relative border-l border-white/5 pl-8 ml-3 flex flex-col gap-10">
              {timeline.map((item, idx) => (
                <motion.div
                  key={item.year}
                  className="relative group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                >
                  {/* Timeline bullet dot */}
                  <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(255,167,38,0.4)] transition-all duration-300">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-700 group-hover:bg-primary transition-all duration-300" />
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-mono font-bold text-primary tracking-widest uppercase">
                      {item.year}
                    </span>
                    <h4 className="text-base font-semibold font-display tracking-wider text-white uppercase mt-1">
                      {item.event}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-500 font-body font-light leading-relaxed mt-1 max-w-md">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column - 3D Globe */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            
            <motion.div
              className="w-full flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <LazyScene
                className="w-full flex justify-center"
                persist={false}
                placeholder={
                  <div className="w-full h-[350px] sm:h-[450px] md:h-[550px] flex items-center justify-center bg-[#050505]/40 glass rounded-full max-w-md mx-auto aspect-square">
                    <span className="text-xs uppercase tracking-widest text-zinc-500 font-display animate-pulse">
                      Initializing 3D Globe...
                    </span>
                  </div>
                }
              >
                <AboutGlobe />
              </LazyScene>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
