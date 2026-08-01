import React from 'react';
import { motion } from 'framer-motion';
import { TiltedCard } from './reactbits/TiltedCard';

export function Hero() {
  const heroPic = "./images/pic1.webp";

  return (
    <section
      id="hero"
      className="relative pt-16 sm:pt-24 pb-8 sm:pb-20 px-3 sm:px-12 border-b border-black/10 overflow-hidden"
    >
      
      {/* Metadata Row */}
      <div className="flex items-center justify-between font-mono text-[9px] sm:text-[11px] uppercase tracking-widest pb-3 sm:pb-8 mb-4 sm:mb-8 border-b border-black/10 text-slate-500">
        <div>STUDENT DEVELOPER // AI CREATOR</div>
        <div className="hidden sm:block">AKHIL TECHNOLOGIES</div>
        <div>[ 01 / 05 ]</div>
      </div>

      {/* Split Editorial Headline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center justify-items-center lg:justify-items-stretch my-3 sm:my-6">

        {/* Left Typography Column - Always Solid Black & Visible */}
        <div className="w-full lg:col-span-4 space-y-1 font-editorial text-3xl sm:text-5xl xl:text-6xl leading-none tracking-tight text-black text-center lg:text-left font-black select-none">
          <div>i'm</div>
          <div>and i</div>
          <div>ideas</div>
        </div>

        {/* Center Portrait Column - Completely Static */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center relative my-4 sm:my-0 w-48 sm:w-80 h-64 sm:h-96">
          <TiltedCard
            imageSrc={heroPic}
            altText="Pedeni Akhil - Hero Portrait"
            captionText="PEDENI AKHIL // PORTRAIT 01"
            scaleOnHover={1.06}
            rotateAmplitude={16}
          />
        </div>

        {/* Right Typography Column - Always Solid Black & Visible */}
        <div className="w-full lg:col-span-4 space-y-1 font-editorial text-3xl sm:text-5xl xl:text-6xl leading-none tracking-tight text-black text-center lg:text-right px-1 lg:px-4 font-black select-none">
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
