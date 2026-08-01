import React from 'react';
import { motion } from 'framer-motion';
import { FOUNDER_INFO } from '../data/portfolioData';
import { ShinyText } from './reactbits/ShinyText';

export function Vision() {
  return (
    <motion.section
      id="vision"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative py-12 sm:py-32 px-3 sm:px-6 max-w-7xl mx-auto text-center z-10 overflow-hidden bg-[#0a0a0a] text-white"
    >
      {/* Background Gold Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#D9A441]/10 blur-3xl pointer-events-none"></div>

      <div className="relative gold-card rounded-3xl p-8 sm:p-20 border-2 border-[#D9A441]/30 max-w-5xl mx-auto overflow-hidden">
        
        {/* Editorial Subtitle with ReactBits ShinyText */}
        <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-[#111111] border border-[#D9A441]/40 text-xs font-mono uppercase tracking-[0.3em] mb-6 sm:mb-8">
          <ShinyText text="FOUNDER'S VISION" speed={3} />
        </div>

        {/* Large Headline Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-heading text-2xl sm:text-6xl lg:text-7xl font-black text-white uppercase leading-tight tracking-tight mb-6 sm:mb-8 break-words"
        >
          BUILDING <br />
          <span className="text-[#D9A441]">THE FUTURE</span> <br />
          WITH AI
        </motion.h2>

        {/* Statement Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif italic text-lg sm:text-3xl text-white max-w-3xl mx-auto font-normal leading-relaxed mb-8 sm:mb-10"
        >
          "{FOUNDER_INFO.visionStatement}"
        </motion.blockquote>

        {/* Brand Stamp */}
        <div className="pt-6 sm:pt-8 border-t border-[#D9A441]/20 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 font-mono text-[10px] sm:text-xs text-[#A0A0A0]">
          <span>PEDENI AKHIL // STUDENT DEVELOPER</span>
          <span className="text-[#D9A441]">AKHIL TECHNOLOGIES INC.</span>
        </div>
      </div>
    </motion.section>
  );
}
