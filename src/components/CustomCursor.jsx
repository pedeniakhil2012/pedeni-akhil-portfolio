import React, { useEffect, useState } from 'react';

export function CustomCursor() {
  const [hasMoved, setHasMoved] = useState(false);
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [hoverType, setHoverType] = useState(null);

  useEffect(() => {
    const cursor = document.getElementById('custom-cursor');
    const ring = document.getElementById('cursor-ring');

    let mouseX = -1000, mouseY = -1000;
    let ringX = -1000, ringY = -1000;
    let active = false;

    if (!cursor || !ring) return;

    const handlePointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate3d(${mouseX - 5}px, ${mouseY - 5}px, 0)`;

      if (!active) {
        active = true;
        setHasMoved(true);
        ringX = mouseX;
        ringY = mouseY;
        ring.style.transform = `translate3d(${ringX - 22}px, ${ringY - 22}px, 0)`;
        cursor.style.opacity = '1';
        ring.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      active = false;
      setHasMoved(false);
      if (cursor) cursor.style.opacity = '0';
      if (ring) ring.style.opacity = '0';
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      document.body.classList.remove('cursor-hover-text', 'cursor-hover-btn', 'cursor-hover-img');
      if (ring) ring.textContent = '';

      if (target.tagName === 'IMG' || target.closest('img') || target.id === 'hero-portrait' || target.id === 'about-portrait') {
        document.body.classList.add('cursor-hover-img');
        if (ring) ring.textContent = 'VIEW';
      } else if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        document.body.classList.add('cursor-hover-btn');
        if (ring) ring.textContent = 'EXPLORE';
      } else if (
        target.closest('h1') ||
        target.closest('h2') ||
        target.closest('h3') ||
        target.closest('h4') ||
        target.closest('blockquote') ||
        target.closest('p') ||
        target.closest('table') ||
        target.closest('.font-editorial') ||
        target.closest('.font-mono')
      ) {
        document.body.classList.add('cursor-hover-text');
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);

    let animationFrameId;
    const animateRing = () => {
      if (active) {
        ringX += (mouseX - ringX) * 0.28;
        ringY += (mouseY - ringY) * 0.28;
        ring.style.transform = `translate3d(${ringX - 22}px, ${ringY - 22}px, 0)`;
      }
      animationFrameId = requestAnimationFrame(animateRing);
    };
    animationFrameId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return null;
}
