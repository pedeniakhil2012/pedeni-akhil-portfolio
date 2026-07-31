import React from 'react';
import { motion } from 'framer-motion';

export function Hero() {
  const heroPic = "./images/pic1.webp";

  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
      className="relative py-12 sm:py-20 px-4 sm:px-12 border-b border-black/10"
    >
      
      {/* Metadata Row */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 font-mono text-[9px] sm:text-[11px] text-slate-500 uppercase tracking-widest pb-4 sm:pb-8 mb-6 sm:mb-8 border-b border-black/10">
        <div>STUDENT DEVELOPER // AI CREATOR</div>
        <div>AKHIL TECHNOLOGIES</div>
        <div>[ 01 / 05 ]</div>
      </div>

      {/* Split Editorial Headline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center justify-items-center lg:justify-items-stretch my-4 sm:my-6">

        {/* Left Typography Column */}
        <div className="w-full lg:col-span-4 space-y-1 font-editorial text-2xl sm:text-5xl xl:text-6xl leading-tight tracking-tight text-black text-center lg:text-left">
          <div>i'm</div>
          <div>and i</div>
          <div>ideas</div>
        </div>

        {/* Center Portrait Column */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
          <div className="relative w-56 sm:w-80 h-72 sm:h-96 rounded-xl overflow-hidden border border-black/20 shadow-2xl bg-white group tilt-card spotlight-card">
            <img
              src={heroPic}
              alt="Pedeni Akhil - Hero Portrait"
              className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-sm p-2 border border-black/10 rounded text-center">
              <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-black font-bold">PEDENI AKHIL // PORTRAIT 01</span>
            </div>
          </div>
        </div>

        {/* Right Typography Column */}
        <div className="w-full lg:col-span-4 space-y-1 font-editorial text-2xl sm:text-5xl xl:text-6xl leading-tight tracking-tight text-black text-center lg:text-right px-2 lg:px-4">
          <div className="font-black">Pedeni</div>
          <div className="font-black">Akhil</div>
          <div>make</div>
          <div>work</div>
        </div>

      </div>

      {/* Subtitle Editorial Paragraph */}
      <div className="max-w-2xl pt-8 sm:pt-12 border-t border-black/10 mt-8 sm:mt-12 grid sm:grid-cols-2 gap-4 sm:gap-6 items-end">
        <div>
          <p className="font-serif italic text-base sm:text-lg text-slate-800 leading-relaxed">
            "Pedeni Akhil is a student developer exploring artificial intelligence, web development, and creative technology. Turning imagination into interactive experiences."
          </p>
        </div>
        <div className="font-mono text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider space-y-1">
          <div>AI-Powered Web & App Creator</div>
          <div className="text-black font-bold">Founder of Akhil Technologies</div>
        </div>
      </div>
    </motion.section>
  );
}
