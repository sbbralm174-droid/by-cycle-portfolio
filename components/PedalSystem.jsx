// components/PedalSystem.jsx
'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export function PedalSystem({ velocity, scrollDelta }) {
  const leftPedalRef = useRef();
  const rightPedalRef = useRef();
  const crankRef = useRef();
  const { nodes, materials } = useGLTF('/models/pedals.glb');

  const pedalPhase = useRef(0);

  useFrame((state, delta) => {
    if (!leftPedalRef.current || !rightPedalRef.current || !crankRef.current) return;

    // Calculate pedal rotation based on velocity
    const pedalSpeed = velocity * 5;
    pedalPhase.current += pedalSpeed * delta;

    // Realistic pedal motion with offset
    leftPedalRef.current.rotation.x = Math.sin(pedalPhase.current) * 0.5;
    rightPedalRef.current.rotation.x = Math.sin(pedalPhase.current + Math.PI) * 0.5;

    // Crank rotation (connected to chain)
    crankRef.current.rotation.x = pedalPhase.current;

    // Apply resistance when not pedaling
    if (velocity < 0.1) {
      pedalPhase.current *= Math.exp(-2 * delta);
    }
  });

  return (
    <group>
      {/* Crank */}
      <group ref={crankRef} position={[0, 0.3, -0.6]}>
        <mesh
          castShadow
          geometry={nodes.crank.geometry}
          material={materials.metal}
        />
      </group>

      {/* Left Pedal */}
      <group ref={leftPedalRef} position={[0.2, 0.15, -0.6]}>
        <mesh
          castShadow
          geometry={nodes.pedal.geometry}
          material={materials.rubber}
        />
      </group>

      {/* Right Pedal */}
      <group ref={rightPedalRef} position={[-0.2, 0.45, -0.6]}>
        <mesh
          castShadow
          geometry={nodes.pedal.geometry}
          material={materials.rubber}
        />
      </group>
    </group>
  );
}