"use client";

import { Star } from "lucide-react";

const row1 = [
  {
    name: "Arthur Pendelton",
    role: "Estate Owner",
    company: "Helios Villa",
    text: "Solyug delivered a masterwork. The custom solar roof tiles look absolutely pristine, seamlessly blending with our estate architecture while yielding full power.",
  },
  {
    name: "Genevieve Roche",
    role: "Sustainability Director",
    company: "Vance Tech Labs",
    text: "Outstanding engineering. Our commercial grid installation went live in 12 days and has lowered our operating power overheads by nearly 42%.",
  },
  {
    name: "Karan Johar",
    role: "Managing Director",
    company: "Aether Metallurgy",
    text: "The megawatt rooftop commissioning is highly robust. Solyug's system designs are state-of-the-art and their lifetime support contract keeps outputs maximized.",
  },
];

const row2 = [
  {
    name: "Sophia Rodriguez",
    role: "Chief Architect",
    company: "S&R Partners",
    text: "We integrate Solyug in all our residential blueprints. They are the only brand that appreciates premium aesthetics as much as raw mechanical efficiency.",
  },
  {
    name: "David Sterling",
    role: "Operations Head",
    company: "Sterling Logistics",
    text: "Our cold chain warehouses are now fully off-grid thanks to their battery storage solution. Complete reliability, zero power outages.",
  },
  {
    name: "Hiroshi Tanaka",
    role: "Chief Engineer",
    company: "Zen Auto Hub",
    text: "Custom high-speed EV charging stations powered purely by rooftop cells. Exceptional execution and brilliant software interfaces.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-32 bg-[#020202] overflow-hidden z-10">
      
      {/* Self-contained CSS styles for infinite marquee loops */}
      <style jsx global>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marquee-left 35s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marquee-right 35s linear infinite;
        }
        .animate-marquee-left:hover, .animate-marquee-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-16 md:mb-20 text-center">
        <span className="text-xs font-display tracking-[0.25em] text-primary uppercase">
          CLIENT VERDICTS
        </span>
        <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-white mt-4">
          Trusted Worldwide
        </h2>
      </div>

      {/* Marquee lanes container */}
      <div className="flex flex-col gap-6 md:gap-8 w-full overflow-hidden select-none">
        
        {/* Row 1: Leftward moving */}
        <div className="flex w-full">
          <div className="animate-marquee-left gap-6 md:gap-8">
            {/* Double the list to ensure seamless looping */}
            {[...row1, ...row1].map((review, idx) => (
              <div
                key={`row1-${idx}`}
                className="glass rounded-3xl p-8 w-[320px] sm:w-[400px] flex flex-col justify-between min-h-[200px] border border-white/5 hover:border-primary/20 transition-all duration-300"
              >
                <div>
                  <div className="flex gap-0.5 text-primary mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 font-body font-light leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold font-display tracking-wide text-white">
                      {review.name}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-body">
                      {review.role}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-primary uppercase border border-primary/20 bg-primary/5 px-2 py-0.5 rounded">
                    {review.company}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward moving */}
        <div className="flex w-full">
          <div className="animate-marquee-right gap-6 md:gap-8">
            {[...row2, ...row2].map((review, idx) => (
              <div
                key={`row2-${idx}`}
                className="glass rounded-3xl p-8 w-[320px] sm:w-[400px] flex flex-col justify-between min-h-[200px] border border-white/5 hover:border-primary/20 transition-all duration-300"
              >
                <div>
                  <div className="flex gap-0.5 text-primary mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 font-body font-light leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold font-display tracking-wide text-white">
                      {review.name}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-body">
                      {review.role}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-primary uppercase border border-primary/20 bg-primary/5 px-2 py-0.5 rounded">
                    {review.company}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
