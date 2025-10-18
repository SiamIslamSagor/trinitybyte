import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Animation presets
export const fadeInUp = {
  opacity: 0,
  y: 60,
  duration: 0.8,
  ease: 'easeOut'
};

export const fadeInLeft = {
  opacity: 0,
  x: -60,
  duration: 0.8,
  ease: 'easeOut'
};

export const fadeInRight = {
  opacity: 0,
  x: 60,
  duration: 0.8,
  ease: 'easeOut'
};

export const scaleIn = {
  opacity: 0,
  scale: 0.8,
  duration: 0.6,
  ease: 'back.out(1.7)'
};

// Scroll-triggered animations
export const scrollReveal = (element: string | Element, options = {}) => {
  return gsap.fromTo(element, 
    { opacity: 0, y: 60 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'easeOut',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        ...options
      }
    }
  );
};

// Stagger animations
export const staggerReveal = (elements: string | Element[], options = {}) => {
  return gsap.fromTo(elements,
    { opacity: 0, y: 60 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.2,
      ease: 'easeOut',
      scrollTrigger: {
        trigger: elements,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
        ...options
      }
    }
  );
};

// Parallax effect
export const parallax = (element: string | Element, speed = 0.5) => {
  return gsap.to(element, {
    yPercent: -50 * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
};

// Magnetic button effect
export const magnetic = (element: HTMLElement, strength = 0.3) => {
  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(element, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)'
    });
  };

  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    element.removeEventListener('mousemove', handleMouseMove);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
};

// Text reveal animation
export const textReveal = (element: string | Element) => {
  return gsap.fromTo(element,
    { opacity: 0, y: 100 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'easeOut',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    }
  );
};

// Loading animation
export const loadingAnimation = (element: string | Element) => {
  return gsap.timeline()
    .fromTo(element, 
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
    )
    .fromTo(element,
      { rotation: 0 },
      { rotation: 360, duration: 1, ease: 'power2.inOut' },
      '-=0.3'
    );
};

// Page transition
export const pageTransition = {
  in: (element: string | Element) => {
    return gsap.fromTo(element,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
  },
  out: (element: string | Element) => {
    return gsap.to(element, {
      opacity: 0,
      y: -30,
      duration: 0.4,
      ease: 'power2.in'
    });
  }
};
