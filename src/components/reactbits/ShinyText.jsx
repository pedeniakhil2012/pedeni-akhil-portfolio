import React from 'react';

export function ShinyText({ text, disabled = false, speed = 3, className = '' }) {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={`inline-block relative overflow-hidden bg-clip-text text-transparent bg-gradient-to-r from-[#D9A441] via-white to-[#D9A441] bg-[length:200%_100%] animate-shiny-text ${
        disabled ? '' : ''
      } ${className}`}
      style={{
        animationDuration: animationDuration,
        backgroundImage: 'linear-gradient(120deg, rgba(217,164,65,1) 0%, rgba(255,255,255,1) 50%, rgba(217,164,65,1) 100%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}
    >
      {text}
    </span>
  );
}
