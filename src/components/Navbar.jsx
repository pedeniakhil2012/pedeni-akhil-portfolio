import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { StaggeredMenu } from './reactbits/StaggeredMenu';

export function Navbar() {
  const [time, setTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      setTime(`${h}:${m}:${s}`);
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#f4f4f0]/90 backdrop-blur-md border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between font-mono text-xs uppercase tracking-wider">
          
          {/* Left Name & Live Location */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a href="#hero" className="font-bold text-black hover:text-slate-600 transition-colors text-[11px] sm:text-xs">
              PEDENI AKHIL
            </a>
            <span className="text-slate-300 hidden md:inline">//</span>
            <div id="live-clock" className="hidden md:inline-block text-[10px] text-slate-700 font-bold tracking-widest bg-white border border-black/10 px-2.5 py-1 rounded font-mono shadow-sm">
              BHUBANESWAR, IN // {time || '00:00:00'} IST
            </div>
          </div>

          {/* Center Logo Monogram */}
          <a href="#hero" className="flex items-center justify-center font-editorial font-black text-xl sm:text-2xl tracking-tighter text-black hover:opacity-70 transition-opacity select-none px-2 py-1">
            PA
          </a>

          {/* Right Navigation Links & Staggered Menu Trigger */}
          <nav className="flex items-center gap-2.5 sm:gap-4 font-mono text-[11px] sm:text-xs text-slate-600">
            <a href="#about" className="hidden sm:inline hover:text-black transition-colors">About</a>
            <a href="#skills" className="hidden md:inline hover:text-black transition-colors">Skills</a>
            <a href="#projects" className="hidden sm:inline hover:text-black transition-colors">Projects</a>
            
            <button
              onClick={() => setMenuOpen(true)}
              className="flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded bg-black text-white font-bold hover:bg-slate-800 transition-all text-[10px] sm:text-xs cursor-pointer shadow-md"
            >
              <Menu className="w-3.5 h-3.5" />
              <span>MENU</span>
            </button>
          </nav>

        </div>
      </header>

      {/* Staggered Fullscreen Menu Overlay */}
      <StaggeredMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

