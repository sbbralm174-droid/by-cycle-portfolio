// worlds/contact/ContactWorld.jsx
'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import * as THREE from 'three';

export function ContactWorld({ position }) {
  const groupRef = useRef();
  const sunRef = useRef();
  const particlesRef = useRef([]);

  useFrame((state, delta) => {
    if (!groupRef.current || !sunRef.current) return;

    // Slow world movement
    groupRef.current.position.z = position * 50;

    // Sun animation
    sunRef.current.position.y = 15 + Math.sin(state.clock.elapsedTime * 0.1) * 1;
    sunRef.current.rotation.y += delta * 0.05;

    // Particle animation
    particlesRef.current.forEach((particle, i) => {
      if (particle) {
        const offset = i * 0.1;
        particle.position.y += Math.sin(state.clock.elapsedTime + offset) * 0.02;
        particle.rotation.y += delta * 0.1;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Golden hour lighting */}
      <ambientLight intensity={0.4} color="#FFB347" />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.2}
        color="#FFD700"
        castShadow
      />

      {/* Sun */}
      <mesh ref={sunRef} position={[0, 15, -100]}>
        <sphereGeometry args={[3, 32, 32]} />
        <meshBasicMaterial
          color="#FFD700"
          emissive="#FFA500"
          emissiveIntensity={0.5}
        />
        {/* Sun glow */}
        <mesh>
          <sphereGeometry args={[5, 16, 16]} />
          <meshBasicMaterial
            color="#FFA500"
            transparent
            opacity={0.2}
            side={THREE.BackSide}
          />
        </mesh>
      </mesh>

      {/* Landscape */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, -75]} receiveShadow>
        <planeGeometry args={[100, 200, 100, 100]} />
        <meshStandardMaterial
          color="#2E8B57"
          roughness={0.8}
          displacementScale={2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Grassy field */}
      {Array.from({ length: 200 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 80,
            -1.9,
            -150 + Math.random() * 200
          ]}
          rotation={[0, Math.random() * Math.PI, 0]}
        >
          <coneGeometry args={[0.1, 0.5 + Math.random() * 1, 3]} />
          <meshStandardMaterial color="#228B22" />
        </mesh>
      ))}

      {/* Contact text */}
      <Text
        position={[0, 5, -50]}
        fontSize={1.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="#000000"
      >
        Let's ride together
      </Text>

      {/* Contact information */}
      <Html position={[0, 2, -50]} center>
        <div className="bg-black/60 backdrop-blur-md p-6 rounded-xl border border-white/20 min-w-[300px] text-center">
          <h3 className="text-xl font-bold text-white mb-4">Get in Touch</h3>
          <div className="space-y-3">
            <a 
              href="mailto:hello@example.com" 
              className="block text-cyan-300 hover:text-cyan-100 transition-colors"
            >
              hello@example.com
            </a>
            <a 
              href="https://linkedin.com/in/example" 
              className="block text-blue-300 hover:text-blue-100 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/example" 
              className="block text-gray-300 hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
          <button className="mt-6 px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-medium hover:opacity-90 transition-opacity">
            Start a Project
          </button>
        </div>
      </Html>

      {/* Floating particles (dandelion seeds) */}
      {Array.from({ length: 50 }).map((_, i) => (
        <mesh
          key={i}
          ref={el => particlesRef.current[i] = el}
          position={[
            (Math.random() - 0.5) * 40,
            Math.random() * 10,
            -100 + Math.random() * 100
          ]}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.7} />
        </mesh>
      ))}

      {/* Distant mountains */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (i - 2) * 25,
            -1,
            -200 + i * 10
          ]}
        >
          <coneGeometry args={[10, 15 + Math.random() * 10, 4]} />
          <meshStandardMaterial color="#2F4F4F" />
        </mesh>
      ))}
    </group>
  );
}