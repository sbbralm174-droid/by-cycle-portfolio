// hooks/useBicyclePhysics.js
'use client';

import { useRef, useCallback } from 'react';
import * as THREE from 'three';

export function useBicyclePhysics() {
  const velocity = useRef(0);
  const acceleration = useRef(0);
  const friction = useRef(0.95);
  const mass = useRef(15); // kg
  const force = useRef(0);

  const update = useCallback((deltaTime, pedalForce, terrainResistance) => {
    // Calculate net force
    const netForce = pedalForce - (terrainResistance * velocity.current);
    
    // Newton's second law: F = ma
    acceleration.current = netForce / mass.current;
    
    // Update velocity with acceleration
    velocity.current += acceleration.current * deltaTime;
    
    // Apply friction
    velocity.current *= friction.current;
    
    // Clamp velocity
    velocity.current = Math.max(0, Math.min(velocity.current, 20));
    
    return velocity.current;
  }, []);

  const applyPedalForce = useCallback((scrollDelta) => {
    // Map scroll delta to physical force (in Newtons)
    const scrollForce = scrollDelta * 0.5;
    force.current = THREE.MathUtils.clamp(force.current + scrollForce, 0, 100);
    
    // Return force for animation
    return force.current;
  }, []);

  const getKineticEnergy = useCallback(() => {
    // E = 1/2 * m * v^2
    return 0.5 * mass.current * velocity.current * velocity.current;
  }, []);

  return {
    velocity,
    update,
    applyPedalForce,
    getKineticEnergy,
    reset: () => {
      velocity.current = 0;
      acceleration.current = 0;
      force.current = 0;
    }
  };
}