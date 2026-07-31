import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function initLenisScroll() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // Initialize 3D Depth Zoom Scroll Reveal on Sections
  document.querySelectorAll('section, footer').forEach((sec) => {
    if (sec.id === 'hero') return;

    gsap.fromTo(sec, 
      { 
        scale: 0.88,
        opacity: 0.2,
        y: 80,
        rotateX: 4
      },
      { 
        scale: 1,
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sec,
          start: 'top 92%',
          end: 'top 30%',
          scrub: 1.2, // Smooth scrub so scrolling UP reverses the animation back into screen depth!
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  });

  return lenis;
}

export function animateTextReveal(target, options = {}) {
  return gsap.from(target, {
    opacity: 0,
    y: options.y || 40,
    duration: options.duration || 1,
    stagger: options.stagger || 0.1,
    ease: options.ease || 'power3.out',
    scrollTrigger: {
      trigger: target,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
      ...options.scrollTrigger
    }
  });
}
