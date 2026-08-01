import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Vision } from './components/Vision';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FluidCanvas } from './components/reactbits/FluidCanvas';
import { CurvedLoop } from './components/reactbits/CurvedLoop';
import { initLenisScroll } from './animations/gsap';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) {
      const lenis = initLenisScroll();
      // Force ScrollTrigger to calculate exact offsets once loader is gone
      setTimeout(() => {
        if (typeof window !== 'undefined' && window.ScrollTrigger) {
          window.ScrollTrigger.refresh();
        }
      }, 300);

      return () => {
        if (lenis && typeof lenis.destroy === 'function') {
          lenis.destroy();
        }
      };
    }
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-[#f4f4f0] text-black font-sans selection:bg-[#000000] selection:text-[#ffffff]">
      {/* Minimal Luxury Editorial Loader */}
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onFinish={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Reticle Cursor (Auto-disabled on mobile/touch screens via CSS) */}
      <CustomCursor />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Editorial Header Navbar with PA Brand Logo Badge */}
      <Navbar />

      {/* Main Editorial Content Container */}
      <div className="max-w-7xl mx-auto sm:border-x border-black/10 mt-12 sm:mt-16 bg-[#f4f4f0]">
        <Hero />
        <CurvedLoop speed={18} text="✦ PEDENI AKHIL ✦ STUDENT DEVELOPER ✦ AI CREATOR ✦ AKHIL TECHNOLOGIES ✦" />
        <About />
        <Skills />
        <Projects />
        <Vision />
        <Timeline />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
