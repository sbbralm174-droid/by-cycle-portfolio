// components/Bicycle.jsx
'use client';

import { useGLTF } from '@react-three/drei';
import { forwardRef } from 'react';

export const Bicycle = forwardRef((props, ref) => {
  // আপনার ডাউনলোড করা ফাইলের পাথ
  const { scene } = useGLTF('/models/bicycle.glb');

  return (
    <group ref={ref} dispose={null}>
      {/* মডেলটিকে স্কেল (ছোট/বড়) করার প্রয়োজন হতে পারে */}
      <primitive 
        object={scene} 
        scale={1.5} 
        position={[0, 0, 0]} 
        rotation={[0, Math.PI, 0]} // সামনের দিকে ঘুরিয়ে দেওয়ার জন্য
      />
      {/* চাকা বা প্যাডেল আলাদাভাবে কন্ট্রোল করতে চাইলে এখানে চিলড্রেন থাকবে */}
      {props.children}
    </group>
  );
});

// এরর এড়াতে মডেলটি প্রি-লোড করে রাখা ভালো
useGLTF.preload('/models/bicycle.glb');