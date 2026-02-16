'use client';

import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import { Suspense, useRef, useEffect, useState } from 'react';
import { WorldManager } from './WorldManager';
import { Bicycle } from './Bicycle';
import { CameraRig } from './CameraRig';
import { PedalSystem } from './PedalSystem';
import { WheelSystem } from './WheelSystem';
import { ScrollHandler } from './ScrollHandler';

export function Experience({ scrollContainer, onWorldChange, onSpeedChange, onRidingStateChange }) {
  const canvasRef = useRef();
  const bicycleRef = useRef();
  const cameraRef = useRef();
  
  // রি-রেন্ডার ট্রিগার করার জন্য স্পিড স্টেট (ঐচ্ছিক কিন্তু স্মুথনেস বাড়ায়)
  const [currentVelocity, setCurrentVelocity] = useState(0);
  const velocity = useRef(0);
  const lastTime = useRef(0);

  // Animation loop
  useEffect(() => {
    let animationFrameId;
    
    const animate = (time) => {
      if (lastTime.current === 0) lastTime.current = time;
      const delta = (time - lastTime.current) / 1000;
      lastTime.current = time;

      // Inertia (বাতাসের বাধা বা ঘর্ষণ)
      velocity.current *= Math.exp(-1.5 * delta);
      if (velocity.current < 0.001) velocity.current = 0;

      // Update bicycle position
      if (bicycleRef.current) {
        bicycleRef.current.position.z += velocity.current * delta * 15;
      }

      // UI এবং ইন্টারনাল স্টেট আপডেট
      const normalizedSpeed = Math.min(velocity.current / 2, 1);
      onSpeedChange(normalizedSpeed);
      onRidingStateChange(velocity.current > 0.05);
      setCurrentVelocity(velocity.current);

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [onSpeedChange, onRidingStateChange]);

  const handleScroll = (delta) => {
    // স্ক্রল ইনপুটকে গতিতে রূপান্তর
    const force = Math.abs(delta) * 0.008;
    velocity.current = Math.min(velocity.current + force, 2.5);
  };

  return (
    <Canvas
      ref={canvasRef}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
      }}
      shadows
      dpr={[1, 2]}
    >
      <color attach="background" args={['#050505']} />
      
      <Suspense fallback={null}>
        <PerspectiveCamera
          ref={cameraRef}
          makeDefault
          fov={50}
          near={0.1}
          far={1000}
          position={[0, 2, 5]}
        />

        <ambientLight intensity={0.4} />
        <directionalLight
          castShadow
          position={[10, 20, 10]}
          intensity={1.5}
          shadow-mapSize={[1024, 1024]}
        />

        {/* Physics Engine Wrapper */}
        <Physics gravity={[0, -9.81, 0]} iterations={10}>
          
          <CameraRig 
            bicycleRef={bicycleRef}
            cameraRef={cameraRef}
            velocity={currentVelocity}
          />

          <WorldManager 
            scrollContainer={scrollContainer}
            onWorldChange={onWorldChange}
            bicyclePosition={bicycleRef.current?.position}
          />

          <Bicycle ref={bicycleRef}>
            <WheelSystem 
              velocity={currentVelocity}
              isPedaling={currentVelocity > 0.1}
            />
            <PedalSystem 
              velocity={currentVelocity}
            />
          </Bicycle>

          {/* Physical Ground */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
            <planeGeometry args={[1000, 1000]} />
            <shadowMaterial opacity={0.3} />
          </mesh>

        </Physics>

        <fog attach="fog" args={['#050505', 5, 45]} />
        <Environment preset="night" />
      </Suspense>

      {scrollContainer && (
        <ScrollHandler
          scrollContainer={scrollContainer}
          onScroll={handleScroll}
        />
      )}
    </Canvas>
  );
}