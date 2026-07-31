import React, { useState } from 'react';
import { Volume2, VolumeX, Menu, X, Sparkles, Send } from 'lucide-react';
import { toggleAmbientSound } from '../../utils/audio';

export function Navbar() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAudioToggle = () => {
    const active = toggleAmbientSound();
    setIsAudioPlaying(active);
  };

  const navLinks = [
    { name: 'Orbit', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-6xl">
      <div className="glass-panel rounded-full px-6 py-3.5 flex items-center justify-between border border-white/10 shadow-2xl">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-600 flex items-center justify-center p-0.5 shadow-glow-cyan">
            <div className="w-full h-full bg-[#030712] rounded-full flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-cyan-400 group-hover:rotate-180 transition-transform duration-500" />
            </div>
          </div>
          <span className="font-heading font-extrabold text-lg tracking-wider text-white">
            AKHIL<span className="text-cyan-400">.3D</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors tracking-wide"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-4">
          {/* Ambient Sound Toggle */}
          <button
            onClick={handleAudioToggle}
            className={`p-2.5 rounded-full border transition-all ${
              isAudioPlaying
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-400 shadow-glow-cyan'
                : 'bg-slate-900/60 border-white/10 text-slate-400 hover:text-white'
            }`}
            title={isAudioPlaying ? 'Mute Ambient Audio' : 'Play Space Audio Drone'}
          >
            {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Contact Button */}
          <a
            href="#contact"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 hover:shadow-glow-cyan transition-all transform hover:-translate-y-0.5"
          >
            <span>Hire Me</span>
            <Send className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 glass-panel rounded-2xl p-6 border border-white/10 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-cyan-400"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <button
              onClick={handleAudioToggle}
              className="flex items-center gap-2 text-sm text-cyan-400"
            >
              {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{isAudioPlaying ? 'Mute Audio' : 'Space Audio'}</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2 rounded-full bg-cyan-400 text-black font-bold text-xs"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
