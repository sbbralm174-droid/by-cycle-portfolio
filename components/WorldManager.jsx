// components/WorldManager.jsx
'use client';

import { Suspense, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { IdentityWorld } from '@/worlds/identity/IdentityWorld';
import { SkillsWorld } from '@/worlds/skills/SkillsWorld';
import { ProjectsWorld } from '@/worlds/projects/ProjectsWorld';
import { ShowreelWorld } from '@/worlds/showreel/ShowreelWorld';
import { ContactWorld } from '@/worlds/contact/ContactWorld';

export function WorldManager({ scrollContainer, onWorldChange, bicyclePosition }) {
  const currentWorld = useRef(0);
  const worldPosition = useRef(0);

  // Track scroll position to change worlds
  useEffect(() => {
    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollTop = scrollContainer.scrollTop;
      const windowHeight = window.innerHeight;
      const worldIndex = Math.floor(scrollTop / windowHeight);
      
      if (worldIndex !== currentWorld.current) {
        currentWorld.current = worldIndex;
        onWorldChange(worldIndex);
      }

      // Calculate world offset for parallax
      worldPosition.current = (scrollTop % windowHeight) / windowHeight;
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [scrollContainer, onWorldChange]);

  useFrame((state) => {
    // Update world position based on bicycle movement
    if (bicyclePosition) {
      worldPosition.current = bicyclePosition.z / 100;
    }
  });

  const renderWorld = () => {
    switch (currentWorld.current) {
      case 0:
        return <IdentityWorld position={worldPosition.current} />;
      case 1:
        return <SkillsWorld position={worldPosition.current} />;
      case 2:
        return <ProjectsWorld position={worldPosition.current} />;
      case 3:
        return <ShowreelWorld position={worldPosition.current} />;
      case 4:
        return <ContactWorld position={worldPosition.current} />;
      default:
        return <IdentityWorld position={worldPosition.current} />;
    }
  };

  return (
    <Suspense fallback={null}>
      {renderWorld()}
    </Suspense>
  );
}