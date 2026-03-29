import React, { useEffect, useState } from 'react';
import { useSettings } from '../context/SettingsContext';

export const FizzBackground: React.FC = () => {
  const { settings } = useSettings();
  const [bubbles, setBubbles] = useState<{ id: number; left: string; size: string; duration: string; delay: string }[]>([]);

  useEffect(() => {
    if (!settings.enableFizz) return;

    const getDensity = () => {
      switch(settings.fizzDensity) {
        case 'low': return 15;
        case 'high': return 60;
        case 'medium':
        default: return 30;
      }
    };

    const getSpeed = () => {
      switch(settings.fizzSpeed) {
        case 'slow': return { min: 8, max: 12 };
        case 'fast': return { min: 2, max: 5 };
        case 'normal':
        default: return { min: 5, max: 10 };
      }
    };

    const density = getDensity();
    const speed = getSpeed();

    const newBubbles = Array.from({ length: density }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 10 + 5}px`,
      duration: `${Math.random() * (speed.max - speed.min) + speed.min}s`,
      delay: `${Math.random() * 10}s`,
    }));
    setBubbles(newBubbles);
  }, [settings.enableFizz, settings.fizzDensity, settings.fizzSpeed]);

  if (!settings.enableFizz) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="bubble"
          style={{
            left: bubble.left,
            width: bubble.size,
            height: bubble.size,
            animationDuration: bubble.duration,
            animationDelay: bubble.delay,
          }}
        />
      ))}
    </div>
  );
};
