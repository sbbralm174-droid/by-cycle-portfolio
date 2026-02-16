// worlds/projects/ProjectsWorld.jsx
'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import * as THREE from 'three';

export function ProjectsWorld({ position }) {
  const groupRef = useRef();
  const bridgesRef = useRef([]);
  const [activeProject, setActiveProject] = useState(null);

  const projects = useMemo(() => [
    {
      title: 'Immersive E-commerce',
      description: '3D product visualization platform',
      color: '#FF6B6B',
      position: [0, 0, -25],
      scale: [8, 0.5, 2]
    },
    {
      title: 'Data Visualization Hub',
      description: 'Real-time interactive data stories',
      color: '#4ECDC4',
      position: [0, 0, -50],
      scale: [10, 0.5, 2]
    },
    {
      title: 'Architectural VR',
      description: 'Virtual property tours',
      color: '#FFD166',
      position: [0, 0, -75],
      scale: [12, 0.5, 2]
    },
    {
      title: 'Educational Platform',
      description: 'Interactive learning experiences',
      color: '#06D6A0',
      position: [0, 0, -100],
      scale: [9, 0.5, 2]
    },
    {
      title: 'Music Visualizer',
      description: 'Audio-reactive 3D environments',
      color: '#118AB2',
      position: [0, 0, -125],
      scale: [7, 0.5, 2]
    }
  ], []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Move world backward as bicycle moves forward
    groupRef.current.position.z = position * 100;

    // Gentle bridge animation
    bridgesRef.current.forEach((bridge, i) => {
      if (bridge) {
        const offset = i * 0.5;
        const bob = Math.sin(state.clock.elapsedTime * 0.5 + offset) * 0.1;
        bridge.position.y = projects[i].position[1] + bob;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Environment lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* River bed */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, -75]}>
        <planeGeometry args={[50, 200]} />
        <meshStandardMaterial
          color="#1B1464"
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>

      {/* Water surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, -75]}>
        <planeGeometry args={[48, 200, 50, 50]} />
        <meshStandardMaterial
          color="#0652DD"
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Project bridges */}
      {projects.map((project, i) => (
        <group
          key={i}
          ref={el => bridgesRef.current[i] = el}
          position={project.position}
          onPointerOver={() => setActiveProject(i)}
          onPointerOut={() => setActiveProject(null)}
        >
          {/* Bridge deck */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={project.scale} />
            <meshStandardMaterial
              color={project.color}
              roughness={0.3}
              metalness={0.7}
            />
          </mesh>

          {/* Bridge supports */}
          <mesh position={[-(project.scale[0]/2 - 0.5), -2, 0]}>
            <cylinderGeometry args={[0.3, 0.5, 4, 8]} />
            <meshStandardMaterial color="#333" />
          </mesh>
          <mesh position={[project.scale[0]/2 - 0.5, -2, 0]}>
            <cylinderGeometry args={[0.3, 0.5, 4, 8]} />
            <meshStandardMaterial color="#333" />
          </mesh>

          {/* Project title */}
          <Text
            position={[0, 2, 0]}
            fontSize={0.5}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {project.title}
          </Text>

          {/* Project info on hover */}
          {activeProject === i && (
            <Html center position={[0, 4, 0]}>
              <div className="bg-black/80 backdrop-blur-sm p-4 rounded-lg border border-white/20 min-w-[200px]">
                <h3 className="font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-gray-300">{project.description}</p>
                <div className="mt-2 flex space-x-2">
                  <span className="px-2 py-1 text-xs bg-white/20 rounded">React</span>
                  <span className="px-2 py-1 text-xs bg-white/20 rounded">Three.js</span>
                  <span className="px-2 py-1 text-xs bg-white/20 rounded">WebGL</span>
                </div>
              </div>
            </Html>
          )}
        </group>
      ))}

      {/* Floating particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={300}
            array={Float32Array.from(
              Array.from({ length: 900 }, (_, i) => {
                if (i % 3 === 0) return (Math.random() - 0.5) * 40;
                if (i % 3 === 1) return Math.random() * 10 - 1;
                return Math.random() * -200;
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
          opacity={0.5}
        />
      </points>
    </group>
  );
}