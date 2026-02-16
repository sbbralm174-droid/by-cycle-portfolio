// components/SoundManager.jsx
'use client';

import { useEffect, useRef } from 'react';
import { Howl } from 'howler';

export function SoundManager({ isRiding, speed, currentWorld }) {
  const windSound = useRef(null);
  const pedalSound = useRef(null);
  const ambientSounds = useRef([]);

  useEffect(() => {
    // Initialize sounds
    windSound.current = new Howl({
      src: ['/sounds/wind.mp3'],
      loop: true,
      volume: 0,
      rate: 1
    });

    pedalSound.current = new Howl({
      src: ['/sounds/pedal.mp3'],
      loop: true,
      volume: 0,
      sprite: {
        pedal: [0, 500]
      }
    });

    // Preload ambient sounds for each world
    const worldAmbientPaths = [
      '/sounds/ambient_urban.mp3',
      '/sounds/ambient_abstract.mp3',
      '/sounds/ambient_bridge.mp3',
      '/sounds/ambient_tunnel.mp3',
      '/sounds/ambient_nature.mp3'
    ];

    ambientSounds.current = worldAmbientPaths.map(path => 
      new Howl({
        src: [path],
        loop: true,
        volume: 0
      })
    );

    return () => {
      windSound.current?.stop();
      pedalSound.current?.stop();
      ambientSounds.current.forEach(sound => sound.stop());
    };
  }, []);

  // Update wind sound based on speed
  useEffect(() => {
    if (!windSound.current) return;

    const windVolume = Math.min(speed * 0.5, 0.3);
    const windRate = 1 + speed * 0.3;

    windSound.current.volume(windVolume);
    windSound.current.rate(windRate);

    if (speed > 0.1 && !windSound.current.playing()) {
      windSound.current.play();
    } else if (speed <= 0.1 && windSound.current.playing()) {
      windSound.current.fade(windVolume, 0, 1000);
    }
  }, [speed]);

  // Update pedal sound
  useEffect(() => {
    if (!pedalSound.current) return;

    const pedalVolume = Math.min(speed * 0.2, 0.1);
    const pedalRate = 1 + speed * 2;

    pedalSound.current.volume(pedalVolume);
    pedalSound.current.rate(pedalRate);

    if (speed > 0.1 && !pedalSound.current.playing()) {
      pedalSound.current.play('pedal');
    } else if (speed <= 0.1 && pedalSound.current.playing()) {
      pedalSound.current.fade(pedalVolume, 0, 500);
    }
  }, [speed]);

  // Update ambient sounds for current world
  useEffect(() => {
    ambientSounds.current.forEach((sound, index) => {
      if (!sound) return;

      const targetVolume = index === currentWorld ? 0.1 : 0;
      
      if (targetVolume > 0 && !sound.playing()) {
        sound.play();
      }
      
      sound.fade(sound.volume(), targetVolume, 1000);
    });
  }, [currentWorld]);

  return null;
}