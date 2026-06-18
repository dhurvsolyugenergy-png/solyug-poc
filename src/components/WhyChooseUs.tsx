"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ZapOff, Hammer, HeartHandshake } from "lucide-react";
import dynamic from "next/dynamic";
import LazyScene from "./LazyScene";

const WhyChooseUsScene = dynamic(() => import("./WhyChooseUsScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-transparent -z-10" />,
});

const stats = [
  { value: 5000, suffix: "+", label: "Installations Completed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 25, suffix: " Yrs", label: "Hardware Warranty" },
  { value: 40, suffix: "%+", label: "Average Energy Savings" },
];

const features = [
  {
    icon: Award,
    title: "Certified Engineers",
    desc: "Rigorous planning and layout execution handled exclusively by our industry-certified energy engineers.",
  },
  {
    icon: ZapOff,
    title: "Premium Equipment",
    desc: "We build using top-tier Tier 1 double-glass monocrystalline PV panels and clean industrial micro-inverters.",
  },
  {
    icon: Hammer,
    title: "Fast Installation",
    desc: "Highly-optimized deployment pipelines setup to commission your active solar array within 14 business days.",
  },
  {
    icon: HeartHandshake,
    title: "Lifetime Support",
    desc: "24/7 digital monitoring integration and instant on-site technical response packages.",
  },
];

// Reusable CountUp component triggered in viewport
function CountUpNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = value;
    const duration = 2000; // 2 seconds
    const increment = end / (duration / 16); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-4xl sm:text-6xl font-bold font-display tracking-tight text-white block">
      {count}{suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden z-10">
      {/* 3D Solar Storm Particle Vortex Background */}
      <LazyScene className="absolute inset-0 w-full h-full -z-10 bg-transparent pointer-events-none select-none" persist={false}>
        <WhyChooseUsScene />
      </LazyScene>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="max-w-xl mb-16 md:mb-24">
          <span className="text-xs font-display tracking-[0.25em] text-primary uppercase">
            UNCOMPROMISING STANDARDS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-white mt-4">
            Why Choose Solyug
          </h2>
        </div>

        {/* Counter Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 pb-16 md:pb-24 border-b border-white/5">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="flex flex-col gap-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <CountUpNumber value={stat.value} suffix={stat.suffix} />
              <span className="text-xs sm:text-sm text-zinc-500 font-body uppercase tracking-wider mt-2 block">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Value Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mt-16 md:mt-24">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="flex flex-col gap-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 text-white">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold font-display tracking-wider text-white uppercase">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-body font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
