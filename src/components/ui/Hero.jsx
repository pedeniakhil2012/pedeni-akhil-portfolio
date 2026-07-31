import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Terminal, ChevronDown } from 'lucide-react';
import { DEVELOPER_INFO } from '../../data/portfolioData';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-32 pb-20 px-6 max-w-7xl mx-auto z-10 pointer-events-none">
      <div className="w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Headline Content */}
        <motion.div
          className="lg:col-span-7 pointer-events-auto"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyan-500/30 mb-6 text-xs font-mono text-cyan-400 tracking-wider">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>{DEVELOPER_INFO.status}</span>
          </div>

          {/* Main Title */}
          <h1 className="font-heading text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-none mb-6">
            CRAFTING <br />
            <span className="text-gradient">IMMERSIVE 3D</span> <br />
            WEB EXPERIENCES
          </h1>

          {/* Subtitle */}
          <p className="text-slate-400 text-base sm:text-xl max-w-xl leading-relaxed mb-8">
            {DEVELOPER_INFO.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 text-white font-bold text-sm tracking-wider uppercase flex items-center gap-3 shadow-glow-cyan hover:scale-105 transition-transform"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-full glass-panel border border-white/20 text-white font-semibold text-sm tracking-wider uppercase flex items-center gap-3 hover:border-cyan-400 transition-colors"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
            {DEVELOPER_INFO.stats.map((stat, idx) => (
              <div key={idx} className="glass-panel p-4 rounded-2xl border border-white/5">
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-xs font-mono text-slate-400 tracking-wide uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Empty Spacer to show 3D Planet */}
        <div className="lg:col-span-5 hidden lg:block h-full min-h-[400px]"></div>
      </div>

      {/* Scroll Down Hint */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors pointer-events-auto"
      >
        <span className="font-mono text-xs tracking-widest uppercase">Scroll Down</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
