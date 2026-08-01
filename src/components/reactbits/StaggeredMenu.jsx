import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, Instagram, Mail } from 'lucide-react';
import { ShinyText } from './ShinyText';

const MENU_ITEMS = [
  { num: '01', title: 'BIOGRAPHY', href: '#about', tag: 'ABOUT ME' },
  { num: '02', title: 'CAPABILITIES', href: '#skills', tag: 'TECH STACK' },
  { num: '03', title: 'SHOWCASE', href: '#projects', tag: 'PORTFOLIO' },
  { num: '04', title: 'EVOLUTION', href: '#timeline', tag: 'JOURNEY' },
  { num: '05', title: 'FOUNDER VISION', href: '#vision', tag: 'MANIFESTO' },
  { num: '06', title: 'TRANSMISSION', href: '#contact', tag: 'CONTACT' },
];

export function StaggeredMenu({ isOpen, onClose }) {
  const overlayVariants = {
    closed: {
      y: '-100%',
      transition: {
        duration: 0.6,
        ease: [0.77, 0, 0.175, 1],
        when: 'afterChildren'
      }
    },
    open: {
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.77, 0, 0.175, 1],
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    closed: { y: 60, opacity: 0, filter: 'blur(8px)' },
    open: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className="fixed inset-0 z-50 bg-[#000000] text-white flex flex-col justify-between p-6 sm:p-16 overflow-y-auto"
        >
          {/* Top Bar inside Menu */}
          <div className="flex items-center justify-between border-b border-white/10 pb-6 font-mono text-xs uppercase tracking-widest text-slate-400">
            <div>
              <ShinyText text="AKHIL TECHNOLOGIES // MENU" speed={3.5} />
            </div>
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2 rounded border border-white/20 bg-white/5 hover:bg-white hover:text-black transition-all font-mono text-xs font-bold text-white uppercase tracking-widest cursor-pointer"
            >
              <span>CLOSE</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Staggered Navigation Items */}
          <div className="my-auto py-8 max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            {MENU_ITEMS.map((item, idx) => (
              <motion.a
                key={idx}
                href={item.href}
                onClick={onClose}
                variants={itemVariants}
                className="group border-b border-white/10 pb-4 flex items-center justify-between hover:border-white transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="font-mono text-xs text-[#D9A441] tracking-widest font-bold">
                    [ {item.num} ]
                  </span>
                  <span className="font-editorial text-2xl sm:text-4xl font-black uppercase text-white group-hover:translate-x-3 transition-transform duration-300">
                    {item.title}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest hidden sm:inline">
                    {item.tag}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
              </motion.a>
            ))}
          </div>

          {/* Bottom Footer inside Menu */}
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-400 uppercase tracking-widest">
            <div>PEDENI AKHIL // BHUBANESWAR, IN</div>
            <div className="flex items-center gap-4 text-white">
              <a href="https://github.com/pedeniakhil" target="_blank" rel="noreferrer" className="hover:text-[#D9A441] transition-colors flex items-center gap-1">
                <Github className="w-4 h-4" />
                <span>GITHUB</span>
              </a>
              <a href="https://instagram.com/pslakhil" target="_blank" rel="noreferrer" className="hover:text-[#D9A441] transition-colors flex items-center gap-1">
                <Instagram className="w-4 h-4" />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
