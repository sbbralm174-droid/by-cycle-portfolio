// app/page.js
'use client';

import { Suspense, useRef, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { LoadingScreen } from '@/components/LoadingScreen';
import { OverlayText } from '@/components/OverlayText';
import { ScrollController } from '@/components/ScrollController';
import { SoundManager } from '@/components/SoundManager';

// Dynamically import heavy 3D components
const Experience = dynamic(() => import('@/components/Experience').then(mod => mod.Experience), {
  ssr: false,
  loading: () => <LoadingScreen />
});

export default function Home() {
  const scrollContainerRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);
  const [currentWorld, setCurrentWorld] = useState(0);
  const [bicycleSpeed, setBicycleSpeed] = useState(0);
  const [isRiding, setIsRiding] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Prevent default scroll behavior
    const preventDefaultScroll = (e) => {
      if (e.target === scrollContainerRef.current) {
        e.preventDefault();
      }
    };
    
    document.addEventListener('wheel', preventDefaultScroll, { passive: false });
    return () => document.removeEventListener('wheel', preventDefaultScroll);
  }, []);

  const worldTexts = [
    "Get on. Start pedaling.",
    "Identity Road",
    "Skills Zone",
    "Project Bridges",
    "Showreel Tunnel",
    "Contact Field"
  ];

  if (!isMounted) {
    return <LoadingScreen />;
  }

  return (
    <>
      <div 
        ref={scrollContainerRef}
        className="scroll-container"
        id="scroll-container"
      >
        {/* World Sections for Scroll Snapping */}
        <div className="world-section" data-world="entry" />
        <div className="world-section" data-world="identity" />
        <div className="world-section" data-world="skills" />
        <div className="world-section" data-world="projects" />
        <div className="world-section" data-world="showreel" />
        <div className="world-section" data-world="contact" />
      </div>

      {/* 3D Experience */}
      <Suspense fallback={<LoadingScreen />}>
        <Experience 
          scrollContainer={scrollContainerRef.current}
          onWorldChange={setCurrentWorld}
          onSpeedChange={setBicycleSpeed}
          onRidingStateChange={setIsRiding}
        />
      </Suspense>

      {/* UI Overlays */}
      <OverlayText text={worldTexts[currentWorld]} />
      <div 
        className="motion-blur" 
        style={{ opacity: bicycleSpeed * 0.5 }}
      />

      {/* Controllers */}
      <ScrollController 
        scrollContainer={scrollContainerRef.current}
        bicycleSpeed={bicycleSpeed}
      />
      
      <SoundManager 
        isRiding={isRiding}
        speed={bicycleSpeed}
        currentWorld={currentWorld}
      />
    </>
  );
}