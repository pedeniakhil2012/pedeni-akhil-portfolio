import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          // Wait 0.5 seconds (500ms) at 100%
          setTimeout(() => {
            setIsDone(true); // Trigger swipe-up animation
            // Wait 1.2s for swipe-up animation to complete before telling parent to unmount
            setTimeout(() => {
              if (typeof onFinish === 'function') {
                onFinish();
              }
            }, 1200);
          }, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 8;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col justify-between p-8 sm:p-16 bg-[#000000] text-[#FFFFFF]"
      initial={{ y: 0 }}
      animate={{ y: isDone ? '-100%' : 0 }}
      transition={{ 
        duration: 1.2, 
        ease: [0.77, 0, 0.175, 1] 
      }}
    >
      {/* Top Metadata Header */}
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-slate-400 border-b border-white/10 pb-4">
        <div>PEDENI AKHIL // AKHIL TECHNOLOGIES</div>
        <div>2026 EDITION</div>
      </div>

      {/* Center Editorial Monogram */}
      <div className="my-auto text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="font-heading text-8xl sm:text-9xl font-black text-white tracking-widest leading-none"
        >
          PA
        </motion.div>
        <div className="font-mono text-xs text-white/70 uppercase tracking-[0.35em]">
          STUDENT DEVELOPER • AI-POWERED CREATOR
        </div>
      </div>

      {/* Bottom Progress & Digital Counter */}
      <div className="border-t border-white/10 pt-6 flex items-end justify-between">
        <div className="w-48 space-y-2">
          <div className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">
            INITIALIZING EXPERIENCE
          </div>
          <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white transition-all duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="font-heading text-5xl sm:text-6xl font-black text-white leading-none">
          {progress < 10 ? `0${progress}` : progress}%
        </div>
      </div>
    </motion.div>
  );
}


