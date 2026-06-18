"use client";

import { motion } from "framer-motion";
import { Home, Building2, Factory, ShieldCheck, BatteryCharging, Zap } from "lucide-react";
import React from "react";

const services = [
  {
    icon: Home,
    title: "Residential Solar",
    desc: "Bespoke architectural solar panels tailored for smart homes and premium modern residential estates.",
  },
  {
    icon: Building2,
    title: "Commercial Solar",
    desc: "Scalable clean solar grid integration designed to optimize operating costs for corporations and high-rise hubs.",
  },
  {
    icon: Factory,
    title: "Industrial Solar",
    desc: "Heavy-duty high-output photovoltaics engineered to fuel manufacturing setups and heavy machinery.",
  },
  {
    icon: ShieldCheck,
    title: "Solar Maintenance",
    desc: "Comprehensive diagnostic checkups, thermal drone imaging, and lifetime system maintenance.",
  },
  {
    icon: BatteryCharging,
    title: "Battery Storage",
    desc: "Advanced lithium-ion power backup units ensuring complete grid independence and zero downtime.",
  },
  {
    icon: Zap,
    title: "EV Charging Stations",
    desc: "High-speed charging terminal arrays powered directly by your custom rooftop solar installations.",
  },
];

export default function Services() {
  // 3D perspective card tilt calculations
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    const rotX = -(y / (box.height / 2)) * 8; // Max 8 degrees
    const rotY = (x / (box.width / 2)) * 8;
    
    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <section id="services" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden z-10">
      {/* Background orange nebula ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-display tracking-[0.25em] text-primary uppercase">
              ECOSYSTEM SOLUTIONS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-white mt-4">
              Premium Solar Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 font-body max-w-sm leading-relaxed font-light">
            We deliver state-of-the-art power setups configured for precision, reliability, and maximum ROI.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="glass rounded-3xl p-8 md:p-10 flex flex-col justify-between min-h-[300px] transition-all duration-300 ease-out cursor-none solar-glow-border relative group overflow-hidden"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.05, duration: 0.6 }}
              >
                {/* Spotlight hover radial card glow */}
                <div className="absolute inset-0 bg-radial from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  {/* Icon Container with subtle gold spotlight */}
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-primary/40 group-hover:bg-primary/5 transition-all duration-500 relative mb-8">
                    <Icon className="w-6 h-6 text-white group-hover:text-primary transition-colors duration-500" />
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                  </div>

                  <h3 className="text-xl font-semibold font-display tracking-wide text-white uppercase group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-sm text-zinc-400 mt-4 leading-relaxed font-body font-light">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-2 text-xs uppercase tracking-widest font-display text-zinc-500 group-hover:text-white transition-colors duration-300">
                  <span>Discover More</span>
                  <span className="translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
