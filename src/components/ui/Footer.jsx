import React from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { DEVELOPER_INFO } from '../../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-6 border-t border-white/10 z-10 bg-[#030712]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-cyan-400/20 border border-cyan-400 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <span className="font-heading font-bold text-sm tracking-wider text-white">
            {DEVELOPER_INFO.name} <span className="text-slate-500">| © {new Date().getFullYear()}</span>
          </span>
        </div>

        {/* System Status Indicator */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-[11px] font-mono text-cyan-400">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span>ORBIT ENGINE ONLINE // 60 FPS</span>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-full glass-panel border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400 transition-colors flex items-center gap-2 text-xs font-mono"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
