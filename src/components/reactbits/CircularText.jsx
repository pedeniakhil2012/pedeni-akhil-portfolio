import React, { useEffect, useRef } from 'react';

export function CircularText({
  text = "PEDENI AKHIL • STUDENT DEVELOPER • AI CREATOR • ",
  className = ""
}) {
  const circleRef = useRef(null);

  useEffect(() => {
    let rotation = 0;
    let animId;

    const spin = () => {
      rotation = (rotation + 0.8) % 360;
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="w-28 h-28 sm:w-36 sm:h-36 relative flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 50 50"
              to="360 50 50"
              dur="10s"
              repeatCount="indefinite"
            />
            <path
              id="circularTextPath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="none"
            />
            <text className="circular-text font-mono text-[6.8px] uppercase font-black tracking-wider">
              <textPath href="#circularTextPath" startOffset="0%">
                {text}
              </textPath>
            </text>
          </g>
        </svg>
      </div>

      {/* Center Monogram Emblem */}
      <div className="circular-badge-center absolute inset-0 m-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-editorial font-black text-xs sm:text-sm shadow-xl border border-white/20 dark:border-black/20">
        PA
      </div>
    </div>
  );
}
