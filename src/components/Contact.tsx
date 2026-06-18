"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Phone, Mail } from "lucide-react";
import LazyScene from "./LazyScene";

// Dynamically import the heavy R3F Earth component with SSR disabled
const ContactEarth = dynamic(() => import("./ContactEarth"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[350px] sm:h-[450px] md:h-[550px] flex items-center justify-center bg-[#050505]/40 glass rounded-full max-w-md mx-auto aspect-square">
      <span className="text-xs uppercase tracking-widest text-zinc-500 font-display animate-pulse">
        Initializing 3D Earth...
      </span>
    </div>
  ),
});

export default function Contact() {
  const [formType, setFormType] = useState<"quote" | "consult">("quote");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate premium dispatch
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden z-10">
      
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Contact Form Frame */}
          <div className="lg:col-span-7">
            <span className="text-xs font-display tracking-[0.25em] text-primary uppercase">
              ENGAGE SYSTEMS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-white mt-4 mb-10">
              Initiate Consultation
            </h2>

            {/* Toggle Form Type */}
            <div className="flex gap-4 p-1 bg-white/5 border border-white/10 rounded-full max-w-sm mb-10">
              <button
                type="button"
                onClick={() => setFormType("quote")}
                className={`flex-1 py-3.5 rounded-full text-xs uppercase tracking-wider font-display font-medium transition-all ${
                  formType === "quote" 
                    ? "bg-primary text-black" 
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Request Quote
              </button>
              <button
                type="button"
                onClick={() => setFormType("consult")}
                className={`flex-1 py-3.5 rounded-full text-xs uppercase tracking-wider font-display font-medium transition-all ${
                  formType === "consult" 
                    ? "bg-primary text-black" 
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Schedule Meeting
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {submitted ? (
                <motion.div 
                  className="p-6 rounded-2xl glass border border-primary/20 text-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <span className="text-primary font-display font-bold uppercase tracking-wider block mb-2">
                    Transmission Successful
                  </span>
                  <p className="text-xs sm:text-sm text-zinc-400 font-body font-light">
                    Your request has been routed to our project planning queue. A representative will contact you in under 12 hours.
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="glass rounded-xl px-5 py-3.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/50 transition-colors cursor-none"
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="glass rounded-xl px-5 py-3.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/50 transition-colors cursor-none"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="glass rounded-xl px-5 py-3.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/50 transition-colors cursor-none"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider">
                      Inquiry Details
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="glass rounded-xl px-5 py-3.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/50 transition-colors cursor-none resize-none"
                      placeholder="Tell us about your roof size, daily power demands, or billing constraints..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-4 px-8 py-4 bg-primary text-black rounded-full font-display text-xs font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 w-full sm:w-auto self-start hover:shadow-[0_0_20px_rgba(255,167,38,0.3)] active:scale-[0.98]"
                  >
                    {formType === "quote" ? "Request System Quote" : "Confirm Schedule"}
                  </button>
                </>
              )}
            </form>
          </div>

          {/* Right: 3D Earth Overlay */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            
            <motion.div
              className="w-full flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <LazyScene
                className="w-full flex justify-center"
                persist={false}
                placeholder={
                  <div className="w-full h-[350px] sm:h-[450px] md:h-[550px] flex items-center justify-center bg-[#050505]/40 glass rounded-full max-w-md mx-auto aspect-square">
                    <span className="text-xs uppercase tracking-widest text-zinc-500 font-display animate-pulse">
                      Initializing 3D Earth...
                    </span>
                  </div>
                }
              >
                <ContactEarth />
              </LazyScene>
            </motion.div>
            
            {/* Quick Contact Info */}
            <div className="flex flex-col sm:flex-row gap-6 items-center justify-center mt-6 w-full max-w-md border-t border-white/5 pt-8">
              <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                <Phone className="w-4 h-4 text-primary" />
                <span>+1 (800) SOL-YUG</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                <Mail className="w-4 h-4 text-primary" />
                <span>support@solyug.com</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
