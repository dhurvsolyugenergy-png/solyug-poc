"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  {
    num: "01",
    title: "Consultation",
    subtitle: "Define Energy Needs",
    desc: "We analyze your historic electricity consumption patterns and draft initial design frameworks matching your layout.",
  },
  {
    num: "02",
    title: "Site Inspection",
    subtitle: "Precision Analysis",
    desc: "Our engineers inspect roof conditions, structural load capabilities, shading profiles, and optimal solar exposure angles.",
  },
  {
    num: "03",
    title: "System Design",
    subtitle: "Tailored Architecture",
    desc: "We compile custom 3D system drawings and shadow models to compute exact cell placements and battery rack designs.",
  },
  {
    num: "04",
    title: "Installation",
    subtitle: "Seamless Commissioning",
    desc: "Our certified crews construct and wire the system, handling grid interconnections and software tracking panels.",
  },
  {
    num: "05",
    title: "Monitoring",
    subtitle: "Active Operations",
    desc: "Your system goes active with 24/7 automated diagnostic tracking, sending real-time energy outputs directly to your mobile app.",
  },
];

export default function SolarProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const scrollSection = scrollSectionRef.current;
    const container = containerRef.current;
    const progressBar = progressBarRef.current;

    if (!scrollSection || !container || !progressBar) return;

    // Check if the user is on a desktop viewport
    const isDesktop = window.innerWidth >= 1024;

    let pin: gsap.core.Tween | undefined;

    if (isDesktop) {
      const scrollWidth = scrollSection.scrollWidth - window.innerWidth;
      
      pin = gsap.to(scrollSection, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Animate the connection progress bar based on horizontal scroll ratio
            progressBar.style.width = `${self.progress * 100}%`;
          },
        },
      });
    }

    return () => {
      if (pin) {
        pin.scrollTrigger?.kill();
        pin.kill();
      }
    };
  }, []);

  return (
    <div ref={containerRef} id="process" className="relative bg-[#020202] z-10">
      
      {/* Desktop Horizontal Scroll Layout */}
      <div className="hidden lg:block h-screen overflow-hidden">
        {/* Absolute Title */}
        <div className="absolute top-16 left-12 md:left-24 z-20 max-w-md">
          <span className="text-xs font-display tracking-[0.25em] text-primary uppercase">
            COMMISSIONING CYCLE
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-white mt-4">
            Solar Process
          </h2>
        </div>

        {/* Global Dotted Line Connector Track */}
        <div className="absolute top-[55%] left-0 w-full h-[1.5px] bg-white/5 z-0">
          {/* Animated solar energy overlay line */}
          <div 
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-primary via-[#FF7043] to-primary w-0 shadow-[0_0_15px_rgba(255,167,38,0.7)] transition-all duration-300 ease-out"
          />
        </div>

        {/* Horizontal Container containing steps */}
        <div 
          ref={scrollSectionRef} 
          className="flex h-full items-center pl-96 pr-[20vw] relative z-10"
          style={{ width: `${steps.length * 40}vw` }}
        >
          {steps.map((step) => (
            <div 
              key={`h-step-${step.num}`} 
              className="w-[35vw] flex-shrink-0 flex flex-col justify-center relative px-12"
            >
              {/* Step indicator dot */}
              <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[#020202] border border-white/10 flex items-center justify-center group-hover:border-primary transition-all duration-300">
                  <div className="w-3.5 h-3.5 rounded-full bg-primary shadow-[0_0_10px_rgba(255,167,38,0.5)]" />
                </div>
              </div>

              <div className="flex flex-col select-none">
                <span className="text-7xl font-bold font-display text-white/5 tracking-wider leading-none">
                  {step.num}
                </span>
                
                <h3 className="text-2xl font-bold font-display uppercase text-white tracking-wide mt-4">
                  {step.title}
                </h3>
                
                <span className="text-xs font-mono font-bold text-primary tracking-widest uppercase mt-1">
                  {step.subtitle}
                </span>

                <p className="text-sm text-zinc-400 font-body font-light leading-relaxed mt-6 max-w-sm">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile/Tablet Vertical Reflow Layout */}
      <div className="block lg:hidden py-20 px-6 max-w-xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-display tracking-[0.25em] text-primary uppercase">
            COMMISSIONING CYCLE
          </span>
          <h2 className="text-3xl font-bold font-display uppercase tracking-tight text-white mt-2">
            Solar Process
          </h2>
        </div>

        {/* Vertical track */}
        <div className="relative border-l border-white/5 pl-8 ml-3 flex flex-col gap-14">
          {steps.map((step, idx) => (
            <motion.div 
              key={`v-step-${step.num}`}
              className="relative"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {/* Bullet */}
              <div className="absolute -left-[41px] top-1 w-6 h-6 rounded-full bg-[#020202] border border-white/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>

              <div className="flex flex-col">
                <span className="text-xs font-mono font-bold text-primary tracking-widest uppercase">
                  Step {step.num}
                </span>
                <h3 className="text-xl font-bold font-display uppercase tracking-wide text-white mt-1">
                  {step.title}
                </h3>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-0.5">
                  {step.subtitle}
                </span>
                <p className="text-xs sm:text-sm text-zinc-400 font-body font-light leading-relaxed mt-3">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
