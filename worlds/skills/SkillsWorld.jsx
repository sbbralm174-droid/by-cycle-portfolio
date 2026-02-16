// worlds/skills/SkillsWorld.jsx
'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function SkillsWorld({ position }) {
  const groupRef = useRef();
  const skillsRef = useRef([]);

  const skills = useMemo(() => [
    { name: 'WebGL', color: '#00D8FF', size: 1.2, position: [3, 2, -20] },
    { name: 'Three.js', color: '#049EF4', size: 1.5, position: [-4, 3, -35] },
    { name: 'React', color: '#61DAFB', size: 1.3, position: [5, 1, -50] },
    { name: 'GSAP', color: '#88CE02', size: 1.1, position: [-3, 4, -65] },
    { name: 'Framer', color: '#0055FF', size: 1.4, position: [4, 2, -80] },
    { name: 'Shader', color: '#7B42F6', size: 1.6, position: [-5, 3, -95] },
    { name: 'Physics', color: '#FF4081', size: 1.2, position: [3, 1, -110] },
    { name: 'UI/UX', color: '#FF6B35', size: 1.3, position: [-4, 4, -125] }
  ], []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Move world backward as bicycle moves forward
    groupRef.current.position.z = position * 100;

    // Animate skill objects
    skillsRef.current.forEach((skill, i) => {
      if (skill) {
        const offset = i * 0.3;
        const pulse = Math.sin(state.clock.elapsedTime * 2 + offset) * 0.2 + 1;
        skill.scale.setScalar(pulse);
        
        // Rotation
        skill.rotation.x += delta * 0.5;
        skill.rotation.y += delta * 0.3;
        
        // Floating motion
        skill.position.y = Math.sin(state.clock.elapsedTime + offset) * 0.5 + skills[i].position[1];
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Abstract environment */}
      <ambientLight intensity={0.4} color="#8A2BE2" />
      <pointLight position={[0, 10, 0]} intensity={0.8} color="#9370DB" />
      
      {/* Flowing ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[30, 200, 100, 100]} />
        <meshStandardMaterial
          color="#1a1a2e"
          wireframe
          emissive="#4A00E0"
          emissiveIntensity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Skill objects */}
      {skills.map((skill, i) => (
        <group
          key={skill.name}
          ref={el => skillsRef.current[i] = el}
          position={skill.position}
        >
          <mesh castShadow receiveShadow>
            <icosahedronGeometry args={[skill.size, 1]} />
            <meshStandardMaterial
              color={skill.color}
              emissive={skill.color}
              emissiveIntensity={0.2}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
          
          {/* Glow effect */}
          <mesh>
            <sphereGeometry args={[skill.size * 1.2, 16, 16]} />
            <meshBasicMaterial
              color={skill.color}
              transparent
              opacity={0.1}
              side={THREE.BackSide}
            />
          </mesh>
        </group>
      ))}

      {/* Particle stream */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={500}
            array={Float32Array.from(
              Array.from({ length: 1500 }, (_, i) => {
                if (i % 3 === 0) return (Math.random() - 0.5) * 30; // x
                if (i % 3 === 1) return Math.random() * 10; // y
                return Math.random() * -200; // z
              })
            )}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          sizeAttenuation
          color="#00D8FF"
          transparent
          opacity={0.3}
        />
      </points>
    </group>
  );
}