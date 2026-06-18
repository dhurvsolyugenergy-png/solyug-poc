"use client";

import dynamic from "next/dynamic";
import Logo from "./Logo";
import { ArrowUp } from "lucide-react";
import LazyScene from "./LazyScene";

// Dynamically import the heavy R3F FooterWave component with SSR disabled
const FooterWave = dynamic(() => import("./FooterWave"), {
  ssr: false,
});

const companyLinks = [
  { name: "About Us", href: "#about-us" },
  { name: "Portfolio", href: "#projects" },
  { name: "Working Process", href: "#process" },
  { name: "News Insights", href: "#blog" },
];

const serviceLinks = [
  { name: "Residential Solar", href: "#services" },
  { name: "Commercial Solar", href: "#services" },
  { name: "Industrial Systems", href: "#services" },
  { name: "Battery Storage", href: "#services" },
];

const resourceLinks = [
  { name: "Solar Guide", href: "#blog" },
  { name: "Energy Rebates", href: "#blog" },
  { name: "Help Center", href: "#contact" },
  { name: "Privacy Policy", href: "#" },
];

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#020202] border-t border-white/5 pt-24 pb-12 overflow-hidden z-10">
      
      {/* 3D WebGL wave shader/particle animation running in background */}
      <LazyScene className="absolute inset-0 w-full h-full -z-10 bg-transparent pointer-events-none select-none" persist={false}>
        <FooterWave />
      </LazyScene>

      {/* Top shadow gradient overlays */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#020202] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/5">
          
          {/* Logo & Info column */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <Logo />
            <p className="text-xs sm:text-sm text-zinc-500 font-body font-light leading-relaxed mt-6 max-w-sm">
              Providing premium grid commissions, smart solar arrays, and high-capacity storage units to elevate modern architectural and industrial sites.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 mt-8">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary/30 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary/30 transition-all duration-300"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary/30 transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav links Columns */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-8">
            <div className="flex flex-col gap-5">
              <span className="text-xs font-display font-bold uppercase tracking-widest text-white">
                Company
              </span>
              <ul className="flex flex-col gap-3">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-xs sm:text-sm text-zinc-500 hover:text-white transition-colors duration-300 font-body"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <span className="text-xs font-display font-bold uppercase tracking-widest text-white">
                Services
              </span>
              <ul className="flex flex-col gap-3">
                {serviceLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-xs sm:text-sm text-zinc-500 hover:text-white transition-colors duration-300 font-body"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <span className="text-xs font-display font-bold uppercase tracking-widest text-white">
                Resources
              </span>
              <ul className="flex flex-col gap-3">
                {resourceLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-xs sm:text-sm text-zinc-500 hover:text-white transition-colors duration-300 font-body"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Subfooter */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-6">
          <span className="text-xs text-zinc-600 font-body font-light">
            © 2026 Solyug Energy Systems. All rights reserved.
          </span>
          
          <button
            onClick={handleScrollTop}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary/40 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
