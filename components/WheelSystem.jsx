// components/WheelSystem.jsx
'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export function WheelSystem({ velocity, isPedaling }) {
  const frontWheelRef = useRef();
  const backWheelRef = useRef();
  const { nodes, materials } = useGLTF('/models/wheels.glb');

  useFrame((state, delta) => {
    if (!frontWheelRef.current || !backWheelRef.current || !isPedaling) return;

    const rotationSpeed = velocity * 10 * delta;
    
    // Realistic wheel rotation with slight variance
    frontWheelRef.current.rotation.x += rotationSpeed;
    backWheelRef.current.rotation.x += rotationSpeed * 0.98; // Slippage simulation

    // Wheel wobble at high speed
    const wobble = velocity > 1 ? Math.sin(state.clock.elapsedTime * 20) * 0.01 : 0;
    frontWheelRef.current.rotation.z = wobble;
    backWheelRef.current.rotation.z = wobble * 0.8;
  });

  return (
    <>
      {/* Front Wheel */}
      <group ref={frontWheelRef} position={[0, 0.5, 0.8]}>
        <mesh
          castShadow
          geometry={nodes.wheel.geometry}
          material={materials.rubber}
        >
          <mesh
            geometry={nodes.spokes.geometry}
            material={materials.metal}
          />
        </mesh>
      </group>

      {/* Back Wheel */}
      <group ref={backWheelRef} position={[0, 0.5, -0.8]}>
        <mesh
          castShadow
          geometry={nodes.wheel.geometry}
          material={materials.rubber}
        >
          <mesh
            geometry={nodes.spokes.geometry}
            material={materials.metal}
          />
        </mesh>
        {/* Sprocket */}
        <mesh
          castShadow
          geometry={nodes.sprocket.geometry}
          material={materials.metal}
          position={[0, 0, -0.1]}
        />
      </group>
    </>
  );
}