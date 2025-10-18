'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface AnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
}

export default function AnimatedText({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.8
}: AnimatedTextProps) {
  const textRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!textRef.current) return;
    
    gsap.registerPlugin(ScrollTrigger);
    
    const directionMap = {
      up: { y: 60, x: 0 },
      down: { y: -60, x: 0 },
      left: { y: 0, x: 60 },
      right: { y: 0, x: -60 }
    };
    
    const initialPosition = directionMap[direction];
    
    gsap.fromTo(textRef.current, 
      {
        opacity: 0,
        ...initialPosition
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease: 'easeOut',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, [delay, direction, duration]);
  
  return (
    <div ref={textRef} className={className}>
      {children}
    </div>
  );
}
