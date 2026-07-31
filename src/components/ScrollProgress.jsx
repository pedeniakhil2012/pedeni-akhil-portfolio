import React, { useEffect, useState } from 'react';

export function ScrollProgress() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollPercent(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-[#111111] z-50">
      <div
        className="h-full bg-gradient-to-r from-[#D9A441] via-[#E5B85C] to-[#D9A441] shadow-[0_0_10px_#D9A441]"
        style={{ width: `${scrollPercent}%` }}
      />
    </div>
  );
}
