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

  // GSAP Section Pinning Card Stack Animation
  const stackedSections = document.querySelectorAll('.stacked-section');
  stackedSections.forEach((sec, i) => {
    if (i < stackedSections.length - 1) {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top top',
        pin: true,
        pinSpacing: false,
        scrub: true
      });
    }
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
