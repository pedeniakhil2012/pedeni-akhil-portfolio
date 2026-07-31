import React from 'react';
import { motion } from 'framer-motion';

export function About() {
  const aboutPic = "./images/pic2.jpeg";

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, scale: 0.86, y: 70 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="py-10 sm:py-24 px-3 sm:px-12 border-b border-black/10 overflow-hidden"
    >
      <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 items-center mb-12 sm:mb-16">
        {/* About Left Column: Pic 2 from images folder */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="relative w-full max-w-xs sm:max-w-sm h-72 sm:h-96 rounded-xl overflow-hidden border border-black/20 shadow-2xl bg-white group">
            <img
              src={aboutPic}
              alt="Pedeni Akhil - About Portrait"
              className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-2 sm:p-3 border border-black/10 rounded">
              <div className="font-heading font-bold text-xs uppercase text-black">Pedeni Akhil</div>
              <div className="font-mono text-[9px] text-black uppercase tracking-widest font-bold">Founder // Akhil Technologies</div>
            </div>
          </div>
        </div>

        {/* About Right Column: Editorial Headline & Manifesto */}
        <div className="lg:col-span-8 space-y-4 sm:space-y-6">
          <div className="font-mono text-[10px] sm:text-xs text-slate-500 uppercase tracking-widest">[ 02 / 05 ] // BIOGRAPHY</div>
          <h2 className="font-editorial text-xl sm:text-4xl lg:text-6xl uppercase tracking-tight leading-tight text-black break-words">
            Young AI Developer at the <span className="font-serif italic font-normal">Intersection</span> of Technology & Design
          </h2>
          <blockquote className="font-serif italic text-base sm:text-xl text-slate-700 leading-relaxed border-l-2 border-black pl-4 sm:pl-6">
            "Pedeni Akhil is a student developer exploring artificial intelligence, web development, and creative technology. Using AI-powered tools, he creates modern digital experiences and continuously learns new technologies to build the future."
          </blockquote>
        </div>
      </div>

      {/* 4-Quadrant Editorial Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/10 border border-black/10">
        
        {/* Quadrant 01 */}
        <div className="bg-[#f4f4f0] p-6 sm:p-12 space-y-3 sm:space-y-4 hover:bg-white transition-colors group">
          <div className="flex items-center justify-between font-editorial text-3xl sm:text-4xl text-slate-300 group-hover:text-black transition-colors">
            <span>01</span>
            <span className="font-mono text-[10px] sm:text-xs tracking-widest text-black font-bold">CORE FOCUS</span>
          </div>
          <h3 className="font-editorial text-lg sm:text-2xl text-black uppercase">AI-Assisted Development</h3>
          <p className="text-slate-600 text-xs font-sans leading-relaxed">
            Leveraging LLMs, neural workflows, and prompt engineering to build next-generation intelligent applications.
          </p>
        </div>

        {/* Quadrant 02 */}
        <div className="bg-[#f4f4f0] p-6 sm:p-12 space-y-3 sm:space-y-4 hover:bg-white transition-colors group">
          <div className="flex items-center justify-between font-editorial text-3xl sm:text-4xl text-slate-300 group-hover:text-black transition-colors">
            <span>02</span>
            <span className="font-mono text-[10px] sm:text-xs tracking-widest text-black font-bold">CORE FOCUS</span>
          </div>
          <h3 className="font-editorial text-lg sm:text-2xl text-black uppercase">Web Architecture</h3>
          <p className="text-slate-600 text-xs font-sans leading-relaxed">
            Building performant, semantic HTML5, CSS3, JavaScript, and Java web systems with responsive layout design.
          </p>
        </div>

        {/* Quadrant 03 */}
        <div className="bg-[#f4f4f0] p-6 sm:p-12 space-y-3 sm:space-y-4 hover:bg-white transition-colors group">
          <div className="flex items-center justify-between font-editorial text-3xl sm:text-4xl text-slate-300 group-hover:text-black transition-colors">
            <span>03</span>
            <span className="font-mono text-[10px] sm:text-xs tracking-widest text-black font-bold">CORE FOCUS</span>
          </div>
          <h3 className="font-editorial text-lg sm:text-2xl text-black uppercase">Mobile Application Dev</h3>
          <p className="text-slate-600 text-xs font-sans leading-relaxed">
            Crafting mobile app architectures focused on seamless user flows and cross-platform UI engineering.
          </p>
        </div>

        {/* Quadrant 04 */}
        <div className="bg-[#f4f4f0] p-6 sm:p-12 space-y-3 sm:space-y-4 hover:bg-white transition-colors group">
          <div className="flex items-center justify-between font-editorial text-3xl sm:text-4xl text-slate-300 group-hover:text-black transition-colors">
            <span>04</span>
            <span className="font-mono text-[10px] sm:text-xs tracking-widest text-black font-bold">CORE FOCUS</span>
          </div>
          <h3 className="font-editorial text-lg sm:text-2xl text-black uppercase">UI/UX & Problem Solving</h3>
          <p className="text-slate-600 text-xs font-sans leading-relaxed">
            Editorial layout design systems, Git/GitHub workflows, and structured algorithmic problem solving.
          </p>
        </div>

      </div>
    </motion.section>
  );
}
