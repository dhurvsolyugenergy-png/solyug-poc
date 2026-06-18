import React from "react";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Dynamic Sun Crescent SVG Icon */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10 md:w-11 md:h-11 transition-transform duration-500 hover:rotate-[30deg]"
      >
        <defs>
          <linearGradient id="solarGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFA726" />
            <stop offset="100%" stopColor="#FF7043" />
          </linearGradient>
          <filter id="logoGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="15" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer radiating rays in counter-clockwise/arc sequence */}
        <g fill="url(#solarGradient)">
          <rect x="190" y="40" width="35" height="100" rx="10" transform="rotate(0, 207, 90)" />
          <rect x="270" y="55" width="35" height="90" rx="10" transform="rotate(25, 287, 100)" />
          <rect x="340" y="90" width="35" height="85" rx="10" transform="rotate(50, 357, 132)" />
          <rect x="385" y="150" width="35" height="80" rx="10" transform="rotate(75, 402, 190)" />
          
          <rect x="110" y="55" width="35" height="90" rx="10" transform="rotate(-25, 127, 100)" />
          <rect x="45" y="95" width="35" height="85" rx="10" transform="rotate(-50, 62, 137)" />
          <rect x="5" y="160" width="35" height="80" rx="10" transform="rotate(-75, 22, 200)" />
          
          <rect x="400" y="225" width="35" height="80" rx="10" transform="rotate(100, 417, 265)" />
          <rect x="390" y="300" width="35" height="80" rx="10" transform="rotate(125, 407, 340)" />
          <rect x="345" y="370" width="35" height="80" rx="10" transform="rotate(150, 362, 410)" />
          
          <rect x="5" y="240" width="35" height="80" rx="10" transform="rotate(-100, 22, 280)" />
          <rect x="25" y="320" width="35" height="80" rx="10" transform="rotate(-125, 42, 360)" />
          <rect x="70" y="390" width="35" height="80" rx="10" transform="rotate(-150, 87, 430)" />
          
          <rect x="285" y="415" width="35" height="80" rx="10" transform="rotate(170, 302, 455)" />
          <rect x="200" y="420" width="35" height="80" rx="10" transform="rotate(190, 217, 460)" />
          <rect x="120" y="410" width="35" height="80" rx="10" transform="rotate(210, 137, 450)" />
        </g>

        {/* Large Crescent Sun shape */}
        <path
          d="M 330 250 A 130 130 0 1 1 200 130 A 130 130 0 0 1 330 250 Z"
          fill="none"
        />
        <path
          d="M 390 250 A 150 150 0 1 1 240 100 A 120 120 0 1 0 390 250 Z"
          fill="url(#solarGradient)"
          filter="url(#logoGlow)"
        />
        
        {/* Inner circle of the sun */}
        <circle cx="275" cy="250" r="75" fill="none" stroke="url(#solarGradient)" strokeWidth="30" />
      </svg>

      {/* Typography: SOLYUG ENERGY */}
      <div className="flex flex-col tracking-[0.15em]">
        <span className="text-xl md:text-2xl font-bold font-display text-white leading-none">
          SOLYUG
        </span>
        <span className="text-[7.5px] font-black text-primary leading-none mt-1 select-none font-display whitespace-nowrap">
          — UNLOCK THE POWER OF SUN —
        </span>
        <span className="text-sm md:text-base font-light text-zinc-400 tracking-[0.34em] leading-none mt-[2px]">
          ENERGY
        </span>
      </div>
    </div>
  );
}
