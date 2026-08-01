import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ArrowRight, ExternalLink } from 'lucide-react';

export function StackCards({ items = [] }) {
  const [cards, setCards] = useState(items);

  const handleNext = () => {
    setCards((prev) => {
      const newArray = [...prev];
      const first = newArray.shift();
      if (first) newArray.push(first);
      return newArray;
    });
  };

  if (!cards || cards.length === 0) return null;

  return (
    <div className="relative w-full max-w-xl mx-auto h-80 sm:h-96 flex items-center justify-center">
      <div className="relative w-full h-full">
        {cards.map((card, index) => {
          const isTop = index === 0;
          const stackIndex = cards.length - 1 - index;
          
          return (
            <motion.div
              key={card.id || index}
              style={{
                zIndex: cards.length - index,
                transformOrigin: 'top center'
              }}
              animate={{
                scale: 1 - index * 0.05,
                y: index * 14,
                rotate: index % 2 === 0 ? index * 1.5 : -index * 1.5,
                opacity: 1 - index * 0.18
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              whileHover={isTop ? { scale: 1.03, y: -6 } : {}}
              onClick={handleNext}
              className={`absolute inset-0 p-6 sm:p-8 rounded-2xl border-2 shadow-2xl backdrop-blur-md cursor-pointer transition-colors ${
                isTop
                  ? 'bg-black text-white border-[#D9A441]'
                  : 'bg-[#111111] text-slate-300 border-white/10'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-[#D9A441] mb-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  <span>[ CARD 0{index + 1} / 0{cards.length} ]</span>
                </div>
                <div className="text-white/40 text-[10px]">CLICK TO CYCLE STACK</div>
              </div>

              <h3 className="font-editorial text-xl sm:text-3xl font-extrabold uppercase tracking-tight text-white mb-3">
                {card.title}
              </h3>

              <p className="font-mono text-xs sm:text-sm text-slate-300 line-clamp-3 mb-6 leading-relaxed">
                {card.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {card.tags?.map((tag, tIdx) => (
                  <span key={tIdx} className="px-2.5 py-1 rounded bg-white/10 text-[#D9A441] font-mono text-[10px] uppercase font-bold">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">
                  TAP FOR NEXT CARD ➔
                </span>
                <ArrowRight className="w-5 h-5 text-[#D9A441]" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
