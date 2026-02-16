// world/identity/IdentityWorld.jsx
'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

export function IdentityWorld({ position }) {
  const groupRef = useRef();
  const textRefs = useRef([]);
  const roadRef = useRef();

  const philosophicalTexts = useMemo(() => [
    "Motion is Meaning",
    "Design with Intent",
    "Code with Rhythm",
    "Create with Purpose",
    "Iterate with Passion",
    "Simplify with Care"
  ], []);

  useFrame((state, delta) => {
    if (!groupRef.current || !roadRef.current) return;

    // Move world backward as bicycle moves forward
    groupRef.current.position.z = position * 100;

    // Animate floating text
    textRefs.current.forEach((text, i) => {
      if (text) {
        const offset = i * 0.5;
        text.position.y = Math.sin(state.clock.elapsedTime + offset) * 0.2;
        text.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + offset) * 0.1;
      }
    });

    // Road animation
    roadRef.current.position.x = Math.sin(state.clock.elapsedTime) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Dawn sky */}
      <ambientLight intensity={0.3} color="#FFA07A" />
      <directionalLight
        position={[10, 5, 5]}
        intensity={0.8}
        color="#FFD700"
        castShadow
      />
      <fog attach="fog" args={['#1a1a2e', 20, 50]} />

      {/* Urban road */}
      <mesh ref={roadRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <planeGeometry args={[8, 200, 1, 1]} />
        <meshStandardMaterial color="#333" roughness={0.8} />
      </mesh>

      {/* Road markings */}
      {Array.from({ length: 40 }).map((_, i) => (
        <mesh
          key={i}
          position={[0, -0.49, -i * 5]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.5, 2, 1, 1]} />
          <meshBasicMaterial color="#FFD700" />
        </mesh>
      ))}

      {/* Building facades */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh
          key={i}
          position={[i % 2 === 0 ? 6 : -6, 2, -i * 10]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2, 8, 0.5]} />
          <meshStandardMaterial color="#2c3e50" roughness={0.7} />
        </mesh>
      ))}

      {/* Floating philosophical text */}
      {philosophicalTexts.map((text, i) => (
        <Float
          key={i}
          speed={2}
          rotationIntensity={0.5}
          floatIntensity={0.5}
        >
          <Text
            ref={el => textRefs.current[i] = el}
            position={[i % 2 === 0 ? 3 : -3, 4, -i * 15]}
            fontSize={0.5}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {text}
          </Text>
        </Float>
      ))}

      {/* Subtle particle mist */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={100}
            array={Float32Array.from(
              Array.from({ length: 300 }, () => (Math.random() - 0.5) * 100)
            )}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          sizeAttenuation
          color="#FFA07A"
          transparent
          opacity={0.3}
        />
      </points>
    </group>
  );
}