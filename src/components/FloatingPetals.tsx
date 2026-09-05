import React from 'react';
import { FloralTheme } from './FloralBackground';

interface FloatingPetalsProps {
  theme: FloralTheme;
}

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({ theme }) => {
  // 8 soft floating petal SVG elements placed strategically
  const petalStyles = [
    { top: '15%', left: '8%', delay: '0s', duration: '18s', size: 24, rotation: 25 },
    { top: '28%', right: '12%', delay: '3s', duration: '22s', size: 28, rotation: -35 },
    { top: '48%', left: '5%', delay: '6s', duration: '20s', size: 20, rotation: 60 },
    { top: '65%', right: '8%', delay: '2s', duration: '25s', size: 30, rotation: -15 },
    { top: '82%', left: '14%', delay: '5s', duration: '19s', size: 22, rotation: 40 },
    { top: '35%', left: '45%', delay: '8s', duration: '24s', size: 18, rotation: -50 },
    { top: '75%', right: '35%', delay: '4s', duration: '21s', size: 26, rotation: 70 },
  ];

  const getPetalColor = () => {
    switch (theme) {
      case 'rose':
        return 'text-rose-400/30 dark:text-rose-400/20';
      case 'emerald':
        return 'text-emerald-500/30 dark:text-emerald-400/20';
      case 'sunset':
        return 'text-amber-500/30 dark:text-amber-400/20';
      case 'lotus':
      default:
        return 'text-teal-400/30 dark:text-teal-300/20';
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none -z-5 overflow-hidden select-none">
      {petalStyles.map((p, i) => (
        <div
          key={i}
          className={`absolute transition-transform ${getPetalColor()}`}
          style={{
            top: p.top,
            left: p.left,
            right: p.right,
            animation: `floatPetal ${p.duration} ease-in-out infinite alternate`,
            animationDelay: p.delay,
            transform: `rotate(${p.rotation}deg)`,
          }}
        >
          {/* Detailed petal SVG */}
          <svg
            width={p.size}
            height={p.size * 1.3}
            viewBox="0 0 30 40"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 0 C25 10 30 25 20 38 C15 42 15 42 10 38 C0 25 5 10 15 0 Z"
              opacity="0.85"
            />
          </svg>
        </div>
      ))}

      <style>{`
        @keyframes floatPetal {
          0% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-25px) translateX(12px) rotate(15deg);
          }
          100% {
            transform: translateY(-45px) translateX(-8px) rotate(-10deg);
          }
        }
      `}</style>
    </div>
  );
};
