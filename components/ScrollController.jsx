// components/ScrollController.jsx
'use client';

import { useEffect, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';

export function ScrollController({ scrollContainer, bicycleSpeed }) {
  const controls = useAnimation();
  const lastSpeed = useRef(0);

  useEffect(() => {
    if (!scrollContainer) return;

    // Show scroll indicator on initial load
    const timer = setTimeout(() => {
      controls.start({
        opacity: [1, 0],
        y: [0, -10],
        transition: {
          duration: 2,
          repeat: Infinity,
          repeatType: 'reverse'
        }
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [scrollContainer, controls]);

  // Update scroll hint based on speed
  useEffect(() => {
    if (bicycleSpeed > 0.1 && lastSpeed.current === 0) {
      // Hide hint when user starts pedaling
      controls.stop();
      controls.set({ opacity: 0 });
    }
    lastSpeed.current = bicycleSpeed;
  }, [bicycleSpeed, controls]);

  return (
    <>
      {/* Scroll indicator */}
      <motion.div
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40"
        initial={{ opacity: 0 }}
        animate={controls}
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm text-gray-400 tracking-widest">SCROLL TO PEDAL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg
              className="w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </div>
      </motion.div>

      {/* Speed indicator */}
      <div className="fixed top-8 right-8 z-40">
        <div className="flex items-center space-x-2">
          <div className="w-32 h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
              initial={{ width: 0 }}
              animate={{ width: `${bicycleSpeed * 100}%` }}
              transition={{ type: "spring", stiffness: 100 }}
            />
          </div>
          <span className="text-sm text-gray-400 w-8">
            {Math.round(bicycleSpeed * 100)}%
          </span>
        </div>
      </div>
    </>
  );
}