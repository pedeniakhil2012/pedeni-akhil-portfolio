import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function TiltedCard({
  imageSrc,
  altText = "Tilted Card",
  captionText = "",
  containerHeight = "24rem",
  containerWidth = "100%",
  imageHeight = "100%",
  imageWidth = "100%",
  scaleOnHover = 1.05,
  rotateAmplitude = 14,
  showMobile = true
}) {
  const ref = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rX = ((mouseY - height / 2) / (height / 2)) * -rotateAmplitude;
    const rY = ((mouseX - width / 2) / (width / 2)) * rotateAmplitude;

    setRotateX(rX);
    setRotateY(rY);

    const glareX = (mouseX / width) * 100;
    const glareY = (mouseY / height) * 100;
    setGlarePos({ x: glareX, y: glareY, opacity: 0.35 });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  const handleTouchMove = (e) => {
    if (!ref.current || !e.touches[0]) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const touchX = e.touches[0].clientX - rect.left;
    const touchY = e.touches[0].clientY - rect.top;

    const rX = ((touchY - height / 2) / (height / 2)) * -rotateAmplitude;
    const rY = ((touchX - width / 2) / (width / 2)) * rotateAmplitude;

    setRotateX(rX);
    setRotateY(rY);

    const glareX = (touchX / width) * 100;
    const glareY = (touchY / height) * 100;
    setGlarePos({ x: glareX, y: glareY, opacity: 0.35 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      className="relative overflow-hidden rounded-xl border border-black/20 shadow-2xl bg-white group cursor-pointer w-full h-full"
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
        scale: rotateX !== 0 ? scaleOnHover : 1
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <img
        src={imageSrc}
        alt={altText}
        className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 pointer-events-none"
      />

      {/* Glare Reflection Lens */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-xl"
        style={{
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.6) 0%, transparent 60%)`,
          opacity: glarePos.opacity
        }}
      />

      {captionText && (
        <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-sm p-2 border border-black/10 rounded text-center pointer-events-none">
          <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-black font-bold">
            {captionText}
          </span>
        </div>
      )}
    </motion.div>
  );
}
