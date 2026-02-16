// components/CameraRig.jsx
'use client';

import { useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import * as THREE from 'three';

export function CameraRig({ bicycleRef, cameraRef, velocity }) {
  const targetPosition = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());
  const cameraOffset = useRef(new THREE.Vector3(0, 2, 5));
  const smoothness = 0.1;

  const [cameraBob] = useState({
    phase: Math.random() * Math.PI * 2,
    intensity: 0
  });

  useFrame((state, delta) => {
    if (!bicycleRef?.current || !cameraRef?.current) return;

    const bicycle = bicycleRef.current;
    const camera = cameraRef.current;

    // Calculate camera position with inertia
    const desiredPosition = new THREE.Vector3(
      bicycle.position.x + cameraOffset.current.x,
      bicycle.position.y + cameraOffset.current.y + Math.sin(cameraBob.phase) * cameraBob.intensity,
      bicycle.position.z + cameraOffset.current.z
    );

    // Apply camera lean based on velocity
    const leanAmount = velocity * 0.2;
    desiredPosition.x += leanAmount;
    desiredPosition.y -= leanAmount * 0.5;

    // Smooth interpolation
    camera.position.lerp(desiredPosition, smoothness);

    // Calculate look-at target (slightly ahead of bicycle)
    const lookAhead = new THREE.Vector3(
      bicycle.position.x,
      bicycle.position.y + 1,
      bicycle.position.z - 3
    );

    // Smooth look-at interpolation
    targetLookAt.current.lerp(lookAhead, smoothness);
    camera.lookAt(targetLookAt.current);

    // Update camera bob based on terrain and speed
    cameraBob.intensity = velocity * 0.1;
    cameraBob.phase += velocity * 10 * delta;

    // Add subtle handheld camera shake
    if (velocity > 0.5) {
      const shake = velocity * 0.01;
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
    }

    // Adjust FOV based on speed (cinematic effect)
    camera.fov = THREE.MathUtils.lerp(camera.fov, 60 + velocity * 10, 0.1);
    camera.updateProjectionMatrix();
  });

  return null;
}