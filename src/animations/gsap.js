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

  // 3D Stacking Card Deck Reveal Effect on Sections
  const sections = document.querySelectorAll('section, footer');
  sections.forEach((sec, idx) => {
    if (sec.id === 'hero') return;

    // Stacking Card Elevation Animation
    gsap.fromTo(sec, 
      { 
        scale: 0.90,
        opacity: 0.3,
        y: 120,
        rotateX: 8,
        transformOrigin: 'top center',
        boxShadow: '0 -30px 80px rgba(0, 0, 0, 0.25)'
      },
      { 
        scale: 1,
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sec,
          start: 'top 90%',
          end: 'top 25%',
          scrub: 1.2, // Smooth scroll scrub for card stacking elevation effect
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  });

  // Individual Card Stagger Reveal (Skills, Quadrants, Projects, Timeline)
  const cardElements = document.querySelectorAll('.gold-card, .tilt-card, .spotlight-card');
  cardElements.forEach((card) => {
    gsap.fromTo(card,
      { y: 50, opacity: 0.4, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 92%',
          end: 'top 65%',
          scrub: 0.8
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
