import React, { useEffect, useRef } from 'react';

export function CurvedLoop({
  text = "✦ PEDENI AKHIL ✦ STUDENT DEVELOPER ✦ AI CREATOR ✦ AKHIL TECHNOLOGIES ✦ CREATIVE TECHNOLOGIST ✦"
}) {
  const textPathRef = useRef(null);

  useEffect(() => {
    let offset = 0;
    let animId;

    const loop = () => {
      offset = (offset - 0.07);
      if (offset <= -100) offset = 0;
      if (textPathRef.current) {
        textPathRef.current.setAttribute('startOffset', `${offset}%`);
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  const fullText = `${text} ${text}`;

  return (
    <div className="w-full bg-black py-3 sm:py-5 border-y border-[#D9A441]/40 shadow-xl my-4 sm:my-8 overflow-hidden select-none">
      <svg className="w-full h-16 sm:h-24" viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path
          id="waveCurvePathReact"
          d="M 0 50 Q 300 15, 600 50 T 1200 50"
          fill="none"
          stroke="#D9A441"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.35"
        />
        <text className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] font-bold fill-[#D9A441]">
          <textPath ref={textPathRef} href="#waveCurvePathReact" startOffset="0%">
            {fullText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
