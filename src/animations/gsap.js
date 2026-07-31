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

  // 3D In-to-Out Depth Zoom Reveal on Sections
  const sections = document.querySelectorAll('section, footer');
  sections.forEach((sec) => {
    if (sec.id === 'hero') return;

    // Timeline for entering (Zoom In-to-Out) & exiting (Depth Recede)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sec,
        start: 'top 95%',
        end: 'top 30%',
        scrub: 1, // Ultra-smooth scroll-driven scrub
      }
    });

    // In-to-Out Zoom Expansion Animation
    tl.fromTo(sec,
      {
        scale: 0.82,          // Starts deep inside screen (small)
        opacity: 0.05,        // Faded out
        y: 150,               // Positioned below
        rotateX: 14,          // Tilted back in 3D perspective
        transformOrigin: '50% 0%',
        filter: 'blur(8px)'   // Depth blur
      },
      {
        scale: 1,             // Expands OUT to full 100% size
        opacity: 1,           // Fully visible
        y: 0,                 // Snaps into natural position
        rotateX: 0,           // Flattens into view
        filter: 'blur(0px)',  // Crystal clear focus
        ease: 'power2.out'
      }
    );
  });

  // Cards In-to-Out Stagger Zoom Reveal
  const cards = document.querySelectorAll('.gold-card, .tilt-card, .spotlight-card');
  cards.forEach((card) => {
    gsap.fromTo(card,
      {
        scale: 0.85,
        opacity: 0.1,
        y: 60,
        filter: 'blur(4px)'
      },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 92%',
          end: 'top 60%',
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
