"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, User } from "lucide-react";

const articles = [
  {
    id: 1,
    title: "The Comprehensive Guide to Premium Home Solar Installations",
    desc: "A breakdown of architectural cell choices, roof calculations, and aesthetic setups for estate owners.",
    date: "June 15, 2026",
    author: "Elena Rostova",
    readTime: "6 min read",
    category: "Guides",
    gradient: "from-amber-950/20 via-zinc-900 to-black",
  },
  {
    id: 2,
    title: "Financial Advantages & Long-Term Benefits of Solar Energy",
    desc: "Exploring return-on-investments, carbon tax offsets, and capital appreciations for corporations.",
    date: "June 10, 2026",
    author: "Marcus Vance",
    readTime: "4 min read",
    category: "Finance",
    gradient: "from-orange-950/20 via-zinc-900 to-black",
  },
  {
    id: 3,
    title: "Understanding Federal Solar Subsidies & Energy Credits",
    desc: "Navigate federal tax codes, solar rebates, and municipal grants to maximize installation efficiency.",
    date: "June 04, 2026",
    author: "Sarah Jenkins",
    readTime: "8 min read",
    category: "Policy",
    gradient: "from-zinc-950 via-zinc-900 to-black",
  },
  {
    id: 4,
    title: "Battery Storage Demystified: Achieving Absolute Grid Independence",
    desc: "A comparison of lithium-phosphate battery architectures, life cycles, and peak load shaving strategies.",
    date: "May 28, 2026",
    author: "David Chen",
    readTime: "5 min read",
    category: "Tech",
    gradient: "from-amber-900/10 via-zinc-900 to-black",
  },
];

export default function Blog() {
  const featured = articles[0];
  const others = articles.slice(1);

  return (
    <section id="blog" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden z-10">
      
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/3 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-xl mb-16">
          <span className="text-xs font-display tracking-[0.25em] text-primary uppercase">
            SOLYUG INTEL
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-white mt-4">
            Energy Insights
          </h2>
        </div>

        {/* Featured Article Hero */}
        <motion.div
          className="glass rounded-3xl overflow-hidden mb-8 p-8 md:p-12 border border-white/5 hover:border-primary/20 transition-all duration-500 relative group cursor-none"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={`absolute inset-0 bg-gradient-to-tr ${featured.gradient} -z-10 group-hover:scale-102 transition-transform duration-700`} />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-40" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 font-mono uppercase">
                <span className="text-primary font-bold border border-primary/20 bg-primary/5 px-3 py-1 rounded-full">
                  Featured
                </span>
                <span>{featured.category}</span>
                <span>•</span>
                <span>{featured.readTime}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-bold font-display uppercase tracking-wide text-white mt-6 leading-tight group-hover:text-primary transition-colors">
                {featured.title}
              </h3>
              
              <p className="text-sm sm:text-base text-zinc-400 font-body font-light leading-relaxed mt-4 max-w-2xl">
                {featured.desc}
              </p>

              {/* Meta indicators */}
              <div className="flex items-center gap-6 mt-8 text-xs text-zinc-500 font-body">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  {featured.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {featured.date}
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-end">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 group-hover:border-primary/40 group-hover:bg-primary/5 flex items-center justify-center transition-all duration-500 relative">
                <ArrowUpRight className="w-6 h-6 text-white group-hover:text-primary transition-colors duration-500" />
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Regular Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {others.map((post, idx) => (
            <motion.div
              key={post.id}
              className="glass rounded-3xl p-8 flex flex-col justify-between min-h-[320px] border border-white/5 hover:border-primary/20 hover:shadow-[0_0_25px_rgba(255,167,38,0.02)] transition-all duration-500 relative group cursor-none overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-tr ${post.gradient} -z-10 group-hover:scale-105 transition-transform duration-700`} />
              
              <div>
                <div className="flex items-center gap-3 text-[10px] text-zinc-500 font-mono uppercase">
                  <span className="text-primary font-bold">{post.category}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h4 className="text-lg md:text-xl font-bold font-display uppercase tracking-wide text-white mt-4 group-hover:text-primary transition-colors duration-300">
                  {post.title}
                </h4>
                
                <p className="text-xs sm:text-sm text-zinc-400 font-body font-light leading-relaxed mt-4">
                  {post.desc}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-xs text-zinc-500 group-hover:text-white transition-colors duration-300 font-mono">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
                <span className="font-display uppercase tracking-wider group-hover:text-primary transition-colors">Read Post →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
