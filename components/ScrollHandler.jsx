// components/ScrollHandler.jsx
'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ScrollHandler({ scrollContainer, onScroll }) {
  const scrollDelta = useRef(0);
  const lastScroll = useRef(0);
  const isScrolling = useRef(false);

  useEffect(() => {
    if (!scrollContainer) return;

    let scrollTimeout;
    
    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) < 5) return;

      const delta = e.deltaY;
      scrollDelta.current = delta;
      
      // Prevent multiple rapid scrolls
      if (!isScrolling.current) {
        isScrolling.current = true;
        onScroll(delta);
        
        // Reset scrolling flag after delay
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          isScrolling.current = false;
          scrollDelta.current = 0;
        }, 100);
      }

      // Apply momentum effect
      if (Math.abs(delta) > 20) {
        const momentum = delta > 0 ? 1 : -1;
        gsap.to(scrollContainer, {
          scrollTop: scrollContainer.scrollTop + (window.innerHeight * momentum),
          duration: 1.5,
          ease: "power2.out"
        });
      }
    };

    // Touch support for mobile
    let touchStart = 0;
    const handleTouchStart = (e) => {
      touchStart = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      const touchEnd = e.touches[0].clientY;
      const delta = touchStart - touchEnd;
      
      if (Math.abs(delta) > 10) {
        handleWheel({ deltaY: delta * 2 });
      }
    };

    scrollContainer.addEventListener('wheel', handleWheel, { passive: false });
    scrollContainer.addEventListener('touchstart', handleTouchStart);
    scrollContainer.addEventListener('touchmove', handleTouchMove);

    return () => {
      scrollContainer.removeEventListener('wheel', handleWheel);
      scrollContainer.removeEventListener('touchstart', handleTouchStart);
      scrollContainer.removeEventListener('touchmove', handleTouchMove);
      clearTimeout(scrollTimeout);
    };
  }, [scrollContainer, onScroll]);

  useFrame(() => {
    // Gradually reduce scroll delta for smooth animation
    scrollDelta.current *= 0.95;
  });

  return null;
}