"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import dynamic from "next/dynamic";
import LazyScene from "./LazyScene";

const ProjectShowcaseScene = dynamic(() => import("./ProjectShowcaseScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-transparent -z-10" />,
});

const categories = ["All", "Residential", "Commercial", "Industrial"];

const projects = [
  {
    id: 1,
    title: "Helios Estate",
    category: "Residential",
    specs: "32kW Integrated Array",
    desc: "Luxury modern residential villa fitted with customized solar roofing slates and lithium backup units.",
    gradient: "from-amber-950/40 via-zinc-900 to-black",
  },
  {
    id: 2,
    title: "Orion Corporate Plaza",
    category: "Commercial",
    specs: "250kW Canopy Grid",
    desc: "Floating solar canopy and EV charging fleet integration for a major office park.",
    gradient: "from-orange-950/40 via-zinc-900 to-black",
  },
  {
    id: 3,
    title: "Aether Metallurgy Plant",
    category: "Industrial",
    specs: "1.2MW High-Yield Roof",
    desc: "Heavy industrial commissioning featuring reinforced structures and grid export optimization.",
    gradient: "from-amber-900/20 via-zinc-900 to-black",
  },
  {
    id: 4,
    title: "Nova Retail Center",
    category: "Commercial",
    specs: "150kW Solar Facade",
    desc: "Bespoke vertical glass solar facade panels feeding utility grids directly.",
    gradient: "from-zinc-900 via-stone-900 to-black",
  },
  {
    id: 5,
    title: "Aura smart Estate",
    category: "Residential",
    specs: "18kW Custom Canopy",
    desc: "Zero-net solar installation paired with automated home energy automation algorithms.",
    gradient: "from-orange-900/30 via-zinc-900 to-black",
  },
  {
    id: 6,
    title: "Zephyr Logistics Terminal",
    category: "Industrial",
    specs: "850kW Rooftop Grid",
    desc: "Megawatt industrial warehouse array supporting off-grid cold chain distribution centers.",
    gradient: "from-amber-950/30 via-zinc-900 to-black",
  },
];

export default function ProjectShowcase() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = activeTab === "All" 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#020202] overflow-hidden z-10">
      
      {/* 3D WebGL Proximity Grid background */}
      <LazyScene className="absolute inset-0 w-full h-full -z-10 bg-transparent pointer-events-none select-none" persist={false}>
        <ProjectShowcaseScene />
      </LazyScene>

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-display tracking-[0.25em] text-primary uppercase">
            SOLYUG PORTFOLIO
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-white mt-4">
            Project Showcase
          </h2>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 mt-10 p-1.5 glass rounded-full max-w-lg">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-display font-medium transition-all duration-300 ${
                  activeTab === cat
                    ? "bg-primary text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Showcase Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                layout
                key={p.id}
                className="glass rounded-3xl overflow-hidden min-h-[380px] flex flex-col justify-between p-8 md:p-10 relative group border border-white/5 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,167,38,0.05)] cursor-none"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
              >
                {/* Custom glowing background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${p.gradient} -z-10 group-hover:scale-105 transition-transform duration-700`} />
                
                {/* Subtle blueprint grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-50 group-hover:opacity-80 transition-opacity" />

                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-primary uppercase border border-primary/20 bg-primary/5 px-3 py-1 rounded-full">
                      {p.category}
                    </span>
                    <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase ml-2">
                      {p.specs}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-primary transition-colors duration-300" />
                </div>

                <div className="mt-auto">
                  <h3 className="text-xl md:text-2xl font-bold font-display uppercase tracking-wide text-white group-hover:text-primary transition-colors duration-300">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-body font-light leading-relaxed mt-4">
                    {p.desc}
                  </p>
                  
                  <div className="w-full h-[1px] bg-white/5 mt-6 group-hover:bg-primary/20 transition-colors" />
                  
                  <span className="text-[10px] uppercase font-display tracking-[0.2em] text-zinc-500 mt-4 block group-hover:text-white transition-colors duration-300">
                    View Project Details →
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
