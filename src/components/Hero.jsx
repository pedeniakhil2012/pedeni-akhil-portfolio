import React from 'react';
import { motion } from 'framer-motion';

export function Hero() {
  const heroPic = "./images/pic1.webp";

  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="relative py-8 sm:py-20 px-3 sm:px-12 border-b border-black/10 overflow-hidden"
    >
      
      {/* Metadata Row */}
      <div className="flex items-center justify-between font-mono text-[9px] sm:text-[11px] text-slate-500 uppercase tracking-widest pb-3 sm:pb-8 mb-4 sm:mb-8 border-b border-black/10">
        <div>STUDENT DEVELOPER // AI CREATOR</div>
        <div className="hidden sm:block">AKHIL TECHNOLOGIES</div>
        <div>[ 01 / 05 ]</div>
      </div>

      {/* Split Editorial Headline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center justify-items-center lg:justify-items-stretch my-3 sm:my-6">

        {/* Left Typography Column */}
        <div className="w-full lg:col-span-4 space-y-0.5 sm:space-y-1 font-editorial text-2xl sm:text-5xl xl:text-6xl leading-tight tracking-tight text-black text-center lg:text-left">
          <div>i'm</div>
          <div>and i</div>
          <div>ideas</div>
        </div>

        {/* Center Portrait Column */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center relative my-2 sm:my-0">
          <div className="relative w-48 sm:w-80 h-64 sm:h-96 rounded-xl overflow-hidden border border-black/20 shadow-2xl bg-white group tilt-card spotlight-card">
            <img
              src={heroPic}
              alt="Pedeni Akhil - Hero Portrait"
              className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/90 backdrop-blur-sm p-1.5 sm:p-2 border border-black/10 rounded text-center">
              <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-black font-bold">PEDENI AKHIL // PORTRAIT 01</span>
            </div>
          </div>
        </div>

        {/* Right Typography Column */}
        <div className="w-full lg:col-span-4 space-y-0.5 sm:space-y-1 font-editorial text-2xl sm:text-5xl xl:text-6xl leading-tight tracking-tight text-black text-center lg:text-right px-1 lg:px-4">
          <div className="font-black">Pedeni</div>
          <div className="font-black">Akhil</div>
          <div>make</div>
          <div>work</div>
        </div>

      </div>

      {/* Subtitle Editorial Paragraph */}
      <div className="max-w-2xl pt-6 sm:pt-12 border-t border-black/10 mt-6 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-end">
        <div>
          <p className="font-serif italic text-sm sm:text-lg text-slate-800 leading-relaxed">
            "Pedeni Akhil is a student developer exploring artificial intelligence, web development, and creative technology. Turning imagination into interactive experiences."
          </p>
        </div>
        <div className="font-mono text-[9px] sm:text-xs text-slate-500 uppercase tracking-wider space-y-1">
          <div>AI-Powered Web & App Creator</div>
          <div className="text-black font-bold">Founder of Akhil Technologies</div>
        </div>
      </div>
    </motion.section>
  );
}
