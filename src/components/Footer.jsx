import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FOUNDER_INFO } from '../data/portfolioData';

export function Footer() {
  const nameRef = useRef(null);

  useEffect(() => {
    const el = nameRef.current;
    if (!el) return;

    const handleMouseEnter = () => {
      gsap.to(el, {
        scale: 1.06,
        letterSpacing: '0.02em',
        textShadow: '0 15px 40px rgba(0,0,0,0.3)',
        duration: 0.5,
        ease: 'power3.out'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        scale: 1,
        x: 0,
        y: 0,
        letterSpacing: '-0.04em',
        textShadow: 'none',
        duration: 0.6,
        ease: 'power3.out'
      });
    };

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.12;
      gsap.to(el, { x, y, duration: 0.4, ease: 'power2.out' });
    };

    el.addEventListener('mouseenter', handleMouseEnter);
    el.addEventListener('mouseleave', handleMouseLeave);
    el.addEventListener('mousemove', handleMouseMove);

    return () => {
      el.removeEventListener('mouseenter', handleMouseEnter);
      el.removeEventListener('mouseleave', handleMouseLeave);
      el.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <motion.footer
      initial={{ opacity: 0, scale: 0.86, y: 70 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="py-12 sm:py-24 px-3 sm:px-12 text-center overflow-hidden bg-white"
    >
      <div
        ref={nameRef}
        className="font-editorial text-2xl sm:text-7xl lg:text-9xl font-black uppercase text-black tracking-tighter leading-none cursor-pointer inline-block transition-transform select-none max-w-full break-words"
      >
        Pedeni Akhil
      </div>
      
      {/* Footer Social Links & Copyright Bar */}
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 pt-8 sm:pt-12 mt-8 sm:mt-12 border-t border-black/10 font-mono text-[10px] sm:text-xs text-slate-500 uppercase tracking-widest">
        <div>AKHIL TECHNOLOGIES © 2026</div>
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
