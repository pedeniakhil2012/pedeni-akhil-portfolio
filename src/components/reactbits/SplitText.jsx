import React from 'react';
import { motion } from 'framer-motion';

export function SplitText({
  text = "",
  className = "",
  delay = 0,
  stagger = 0.05,
  animationFrom = { opacity: 0, y: 40, filter: 'blur(10px)' },
  animationTo = { opacity: 1, y: 0, filter: 'blur(0px)' },
  easing = [0.25, 1, 0.5, 1]
}) {
  const words = text.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay
      }
    }
  };

  const itemVariants = {
    hidden: animationFrom,
    visible: {
      ...animationTo,
      transition: {
        duration: 0.7,
        ease: easing
      }
    }
  };

  return (
    <motion.span
      className={`inline-flex flex-wrap gap-[0.25em] ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.01 }}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={itemVariants} className="inline-block text-black font-black">
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
