import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, Folder, Flame, Layers } from 'lucide-react';
import { EXPERIMENTS_CATEGORIES, FEATURED_PROJECTS } from '../data/portfolioData';
import { StackCards } from './reactbits/StackCards';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("fullstack");

  const currentCategoryData = EXPERIMENTS_CATEGORIES.find((cat) => cat.id === activeCategory) || EXPERIMENTS_CATEGORIES[0];

  const stackProjectItems = [
    {
      id: 'p1',
      title: 'SESSION PSL VAULT',
      description: 'The ultimate encrypted vault for Session IDs and Recovery Phrases. Highly available, anonymous security.',
      tags: ['REACT', 'ENCRYPTION', 'CLOUDFLARE', 'SECURITY']
    },
    {
      id: 'p2',
      title: 'AI PORTFOLIO OS',
      description: 'Luxury editorial web application with GSAP physics, Lenis smooth scrolling, and custom AI components.',
      tags: ['VITE', 'TAILWIND', 'GSAP', 'FRAMER MOTION']
    },
    {
      id: 'p3',
      title: 'VISION CREATIVE LAB',
      description: 'Generative AI experimentation hub exploring autonomous agent design and neural canvas rendering.',
      tags: ['JAVA', 'PYTHON', 'AI WORKFLOWS', 'CANVAS']
    }
  ];

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="py-10 sm:py-24 px-3 sm:px-12 border-b border-black/10 overflow-hidden bg-[#f4f4f0]"
    >
      <div className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
        <div>
          <div className="font-mono text-[10px] sm:text-xs text-slate-500 uppercase tracking-widest mb-2">
            [ 03 / 05 ] // PORTFOLIO SHOWCASE
          </div>
          <h2 className="font-editorial text-2xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-black break-words">
            Crafting <span className="font-serif italic font-normal text-slate-700">Solutions</span> That Work
          </h2>
        </div>
        <div className="font-mono text-[10px] sm:text-xs text-black font-bold uppercase tracking-widest border-b-2 border-black pb-1 self-start md:self-auto">
          LIVE DEPLOYMENTS & PROTOTYPES
        </div>
      </div>

      {/* 3D INTERACTIVE CARD STACK COMPONENT */}
      <div className="mb-16 py-6 border-y border-black/10">
        <div className="text-center font-mono text-xs uppercase tracking-widest text-slate-500 mb-6 flex items-center justify-center gap-2">
          <Layers className="w-4 h-4 text-[#D9A441]" />
          <span>REACT BITS // 3D INTERACTIVE CARD STACK</span>
        </div>
        <StackCards items={stackProjectItems} />
      </div>

      {/* FEATURED DEPLOYED PROJECT CARD: SESSION PSL */}
      <div className="mb-12 sm:mb-16 bg-white border-2 border-black p-6 sm:p-12 relative overflow-hidden group shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
          <div className="space-y-3 sm:space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-xs uppercase tracking-widest text-slate-500">
              <span className="px-2.5 py-1 bg-black text-white font-bold rounded-sm text-[9px] sm:text-xs">FEATURED DEPLOYMENT</span>
              <span>// SECURE ENCRYPTED VAULT</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-5xl font-black text-black uppercase tracking-tight">
              Session PSL
            </h3>
            <div className="font-serif italic text-base sm:text-xl text-slate-800 font-semibold">
              "Your Identity. Secured and Encrypted."
            </div>
            <p className="font-mono text-xs text-slate-600 leading-relaxed">
              SessionPSL is the ultimate vault for your Session IDs and Recovery Phrases. Encrypted, highly available, and tailored for secure, anonymous communication.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 sm:pt-3 font-mono text-xs">
              <a href="https://session-psl.pages.dev" target="_blank" rel="noopener noreferrer" className="px-5 sm:px-6 py-3 sm:py-3.5 bg-black text-white font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors inline-flex items-center gap-2 text-xs">
                <span>LAUNCH SESSION PSL</span>
                <span>↗</span>
              </a>
              <span className="text-slate-500 font-semibold text-xs truncate max-w-full">session-psl.pages.dev</span>
            </div>
          </div>

          {/* Security Card Visual Badge */}
          <div className="w-full lg:w-80 h-44 sm:h-52 bg-[#000000] text-white p-5 sm:p-6 rounded-xl border border-black flex flex-col justify-between font-mono text-xs shadow-2xl relative">
            <div className="flex justify-between items-center text-slate-400 text-[10px] tracking-widest">
              <span>ENCRYPTED VAULT</span>
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                LIVE
              </span>
            </div>
            <div>
              <div className="font-editorial text-xl sm:text-2xl font-black text-white tracking-widest">SESSION PSL</div>
              <div className="text-[10px] text-slate-400 mt-1">SESSION ID & RECOVERY VAULT</div>
            </div>
            <div className="text-[9px] text-slate-400 truncate border-t border-white/10 pt-2">
              HTTPS://SESSION-PSL.PAGES.DEV
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
        {EXPERIMENTS_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`p-5 sm:p-8 text-left transition-all ${
              activeCategory === cat.id
                ? 'bg-white border-2 border-black'
                : 'bg-[#f4f4f0] border border-black/10 opacity-70 hover:opacity-100'
            }`}
          >
            <span className="font-editorial text-2xl sm:text-3xl font-black text-black block mb-1 sm:mb-2">{cat.id}</span>
            <h3 className="font-editorial text-lg sm:text-xl font-bold uppercase text-black">{cat.title}</h3>
            <p className="font-mono text-[11px] sm:text-xs text-slate-500 mt-1">{cat.subtitle}</p>
          </button>
        ))}
      </div>

      {/* Active Category Items Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="bg-white p-6 sm:p-12 border border-black/10"
        >
          <h3 className="font-editorial text-xl sm:text-2xl font-bold uppercase text-black mb-6 sm:mb-8">
            {currentCategoryData.id} — {currentCategoryData.title.toUpperCase()}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {currentCategoryData.items.map((item, idx) => (
              <div key={idx} className="p-4 sm:p-6 bg-[#f4f4f0] border border-black/10">
                <h4 className="font-editorial text-base sm:text-lg font-bold text-black mb-1">{item.name}</h4>
                <p className="font-mono text-[11px] sm:text-xs text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}
