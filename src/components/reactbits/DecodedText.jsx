import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789//✦★";

export function DecodedText({
  text = "",
  className = "",
  speed = 40,
  scrambleDuration = 600
}) {
  const [displayText, setDisplayText] = useState(text);

  const triggerScramble = () => {
    let iteration = 0;
    const maxIterations = text.length;

    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " " || char === "/" || char === "[") return char;
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      iteration += 1 / 3;

      if (iteration >= maxIterations) {
        setDisplayText(text);
        clearInterval(interval);
      }
    }, speed);
  };

  return (
    <motion.span
      className={className}
      onViewportEnter={triggerScramble}
      whileHover={triggerScramble}
    >
      {displayText}
    </motion.span>
  );
}
