import React, { useRef, useEffect, useState } from 'react';

export function VariableProximity({
  text = "",
  className = "",
  radius = 120,
  falloff = "linear",
  minScale = 1,
  maxScale = 1.35,
  minWeight = 700,
  maxWeight = 900
}) {
  const containerRef = useRef(null);
  const letterRefs = useRef([]);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    letterRefs.current.forEach((letterEl) => {
      if (!letterEl) return;
      const rect = letterEl.getBoundingClientRect();
      const letterCenterX = rect.left + rect.width / 2;
      const letterCenterY = rect.top + rect.height / 2;

      const distance = Math.hypot(mousePos.x - letterCenterX, mousePos.y - letterCenterY);

      if (distance < radius) {
        const normDist = 1 - distance / radius;
        const scale = minScale + (maxScale - minScale) * normDist;
        const translateY = -normDist * 8; // Fluid lift effect
        letterEl.style.transform = `scale(${scale}) translateY(${translateY}px)`;
        letterEl.style.transition = 'transform 0.1s cubic-bezier(0.2, 0.8, 0.2, 1)';
        const isDark = document.documentElement.classList.contains('dark');
        const isGlass = document.documentElement.classList.contains('glass');
        letterEl.style.color = isDark ? '#ffffff' : (isGlass ? '#0f172a' : '#000000');
      } else {
        letterEl.style.transform = `scale(1) translateY(0px)`;
        letterEl.style.transition = 'transform 0.35s ease-out, color 0.35s ease-out';
        letterEl.style.color = '';
      }
    });
  }, [mousePos, radius, minScale, maxScale]);

  const words = text.split(" ");
  let letterIndex = 0;

  return (
    <span ref={containerRef} className={`inline-flex flex-wrap gap-[0.25em] ${className}`}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap">
          {word.split("").map((char, cIdx) => {
            const currentIdx = letterIndex++;
            return (
              <span
                key={cIdx}
                ref={(el) => (letterRefs.current[currentIdx] = el)}
                className="inline-block transition-transform duration-100 will-change-transform cursor-pointer"
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
