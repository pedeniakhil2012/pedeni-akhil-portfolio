import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FOUNDER_INFO } from '../data/portfolioData';
import { ShinyText } from './reactbits/ShinyText';
import { VariableProximity } from './reactbits/VariableProximity';

export function Footer() {
  const nameRef = useRef(null);

  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="py-12 sm:py-24 px-3 sm:px-12 text-center overflow-hidden bg-white text-black"
    >
      <div
        ref={nameRef}
        className="font-editorial text-3xl sm:text-7xl lg:text-9xl font-black uppercase text-black tracking-tighter leading-none cursor-pointer inline-block select-none max-w-full break-words"
      >
        <VariableProximity text="Pedeni Akhil" radius={160} maxScale={1.3} />
      </div>
      
      {/* Footer Social Links & Copyright Bar */}
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 pt-8 sm:pt-12 mt-8 sm:mt-12 border-t border-black/10 font-mono text-[10px] sm:text-xs text-slate-500 uppercase tracking-widest">
        <div>
          <ShinyText text="AKHIL TECHNOLOGIES © 2026" speed={4} />
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <a href={FOUNDER_INFO.socialsPrimary.instagram} target="_blank" rel="noreferrer" className="hover:text-black transition-colors">Instagram</a>
          <span>/</span>
          <a href={FOUNDER_INFO.socialsPrimary.github} target="_blank" rel="noreferrer" className="hover:text-black transition-colors">GitHub</a>
          <span>/</span>
          <a href={FOUNDER_INFO.socialsSecondary.instagram} target="_blank" rel="noreferrer" className="hover:text-black transition-colors">@pslakhil</a>
        </div>
        <div>pedeniakhil.dpdns.org</div>
      </div>
    </motion.footer>
  );
}
