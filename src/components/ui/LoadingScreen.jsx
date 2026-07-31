import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("INITIALIZING DEEP SPACE ENGINE...");

  useEffect(() => {
    const textSequence = [
      "INITIALIZING DEEP SPACE ENGINE...",
      "LOADING 3D PLANET MESH & SHADERS...",
      "COMPILING WEBGPU PARTICLE MATRIX...",
      "SYSTEM READY // TELEPORTING TO ORBIT"
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onFinish(), 600);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 15) + 5;
        const textIdx = Math.min(Math.floor((next / 100) * textSequence.length), textSequence.length - 1);
        setLoadingText(textSequence[textIdx]);
        return Math.min(next, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] text-slate-100"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
      >
        <div className="relative flex items-center justify-center w-32 h-32 mb-8">
          <div className="absolute inset-0 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
          <div className="absolute inset-2 border-4 border-purple-500/20 border-b-purple-500 rounded-full animate-spin-slow"></div>
          <div className="w-4 h-4 bg-cyan-400 rounded-full shadow-glow-cyan animate-pulse"></div>
        </div>

        <h2 className="font-heading text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-400 to-purple-500 mb-4">
          CYBER // ORBIT
        </h2>

        <div className="w-72 h-1.5 bg-slate-800 rounded-full overflow-hidden mb-4 border border-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 to-purple-600"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="font-mono text-xs tracking-wider text-cyan-400/80">
          {loadingText} ({progress}%)
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
