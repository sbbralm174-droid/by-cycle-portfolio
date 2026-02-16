// worlds/showreel/ShowreelWorld.jsx
'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ShowreelWorld({ position }) {
  const groupRef = useRef();
  const tunnelRef = useRef();
  const lightsRef = useRef([]);

  const lightCount = 100;
  const tunnelSegments = 50;

  useFrame((state, delta) => {
    if (!groupRef.current || !tunnelRef.current) return;

    // Move world backward at faster pace
    groupRef.current.position.z = position * 150;

    // Tunnel rotation and movement
    tunnelRef.current.rotation.z += delta * 0.2;
    tunnelRef.current.rotation.x += delta * 0.1;

    // Animate lights
    lightsRef.current.forEach((light, i) => {
      if (light) {
        const speed = 0.5 + (i % 3) * 0.2;
        light.position.z += delta * speed * 20;
        
        // Reset position when out of view
        if (light.position.z > 20) {
          light.position.z = -200;
        }
        
        // Pulsing intensity
        light.intensity = 1 + Math.sin(state.clock.elapsedTime * 3 + i) * 0.5;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* High intensity lighting */}
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#FF00FF" />
      <pointLight position={[10, 5, -50]} intensity={1.5} color="#00FFFF" />

      {/* Tunnel structure */}
      <group ref={tunnelRef} position={[0, 0, -100]}>
        {Array.from({ length: tunnelSegments }).map((_, i) => {
          const radius = 5 - (i * 0.05);
          const z = -i * 4;
          
          return (
            <mesh key={i} position={[0, 0, z]}>
              <ringGeometry args={[radius, radius + 0.5, 64, 1]} />
              <meshBasicMaterial
                color="#000"
                side={THREE.DoubleSide}
                transparent
                opacity={0.8 - (i * 0.015)}
              />
            </mesh>
          );
        })}
      </group>

      {/* Streaking lights */}
      {Array.from({ length: lightCount }).map((_, i) => (
        <pointLight
          key={i}
          ref={el => lightsRef.current[i] = el}
          position={[
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 8,
            Math.random() * -200
          ]}
          color={new THREE.Color().setHSL(Math.random(), 1, 0.5)}
          intensity={1}
          distance={20}
        >
          <mesh>
            <sphereGeometry args={[0.1]} />
            <meshBasicMaterial
              color={new THREE.Color().setHSL(Math.random(), 1, 0.5)}
              emissiveIntensity={10}
            />
          </mesh>
        </pointLight>
      ))}

      {/* Motion blur particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={1000}
            array={Float32Array.from(
              Array.from({ length: 3000 }, (_, i) => {
                if (i % 3 === 0) return (Math.random() - 0.5) * 10;
                if (i % 3 === 1) return (Math.random() - 0.5) * 10;
                return Math.random() * -300;
              })
            )}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          sizeAttenuation
          color="#ffffff"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Speed lines */}
      <mesh position={[0, 0, -50]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 200, 8, 1, true]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.3}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}