"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Loader from "@/components/Loader";
import LazyScene from "@/components/LazyScene";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutUs from "@/components/AboutUs";
import SolarProcess from "@/components/SolarProcess";
import ProjectShowcase from "@/components/ProjectShowcase";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Dynamically import the WebGL Hero 3D background with SSR disabled
const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#030303] -z-10" />,
});

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Luxury Intro preloader percentage counter */}
      <Loader onComplete={() => setLoading(false)} />

      {/* Trailing mouse follower glow */}
      <CustomCursor />

      {!loading && (
        <SmoothScroll>
          <div className="relative min-h-screen selection:bg-primary selection:text-black">
            
            {/* Immersive Floating 3D Background behind Hero text */}
            <LazyScene className="absolute top-0 left-0 w-full h-screen -z-10" persist={false}>
              <HeroScene />
            </LazyScene>

            {/* Navigation Header */}
            <Navbar />

            {/* Layout Main sections */}
            <main>
              {/* Hero overlay */}
              <Hero />
              
              {/* Service Cards */}
              <Services />
              
              {/* Stats & Why Choose Us */}
              <WhyChooseUs />
              
              {/* Narrative Mission & Globe */}
              <AboutUs />
              
              {/* Horizontal Storytelling process */}
              <SolarProcess />
              
              {/* Portfolio Grid */}
              <ProjectShowcase />
              
              {/* Infinite Reviews Marquees */}
              <Testimonials />
              
              {/* Knowledge Center */}
              <Blog />
              
              {/* Interactive Inquiries form */}
              <Contact />
            </main>

            {/* Large Informational Footer */}
            <Footer />

          </div>
        </SmoothScroll>
      )}
    </>
  );
}
