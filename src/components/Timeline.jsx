import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE } from '../data/portfolioData';

export function Timeline() {
  return (
    <motion.section
      id="timeline"
      initial={{ opacity: 0, scale: 0.86, y: 70 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="relative py-12 sm:py-32 px-3 sm:px-6 max-w-7xl mx-auto z-10 overflow-hidden"
    >
      {/* Section Label */}
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <span className="w-8 h-[1px] bg-[#D9A441]"></span>
        <span className="font-mono text-xs text-[#D9A441] uppercase tracking-[0.3em]">
          04 // LEARNING JOURNEY
        </span>
      </div>

      <div className="mb-10 sm:mb-16">
        <h2 className="font-heading text-2xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase leading-none break-words">
          DEVELOPER <span className="text-[#D9A441]">EVOLUTION</span>
        </h2>
        <p className="text-xs sm:text-sm font-mono text-[#A0A0A0] mt-3 sm:mt-4 uppercase tracking-wider">
          A STEP-BY-STEP PROGRESSION SHOWCASING GROWTH AS A YOUNG CREATIVE TECHNOLOGIST.
        </p>
      </div>

      {/* Horizontal / Vertical Timeline Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
        {TIMELINE.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="gold-card rounded-2xl p-5 sm:p-6 relative flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <span className="font-heading text-xl sm:text-2xl font-black text-[#D9A441]">
                  {item.step}
                </span>
                <div className="w-2.5 h-2.5 rounded-full bg-[#D9A441]"></div>
              </div>

              <h3 className="font-heading text-base sm:text-xl font-bold text-white uppercase group-hover:text-[#D9A441] transition-colors mb-2">
                {item.title}
              </h3>

              <p className="text-xs text-[#A0A0A0] leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="pt-3 sm:pt-4 mt-4 sm:mt-6 border-t border-[#D9A441]/10 font-mono text-[10px] text-[#D9A441]">
              STAGE {item.step} // 2026
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
