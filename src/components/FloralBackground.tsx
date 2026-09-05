import React from 'react';
import floralLightBg from '../assets/images/floral_bg_1788627153200.jpg';
import floralDarkBg from '../assets/images/dark_floral_bg_1788627170912.jpg';

export type FloralTheme = 'lotus' | 'rose' | 'emerald' | 'sunset';

interface FloralBackgroundProps {
  darkMode: boolean;
  theme?: FloralTheme;
}

export const FloralBackground: React.FC<FloralBackgroundProps> = ({
  darkMode,
  theme = 'lotus',
}) => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
      {/* 1. Base Floral Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700 ease-in-out"
        style={{
          backgroundImage: `url(${darkMode ? floralDarkBg : floralLightBg})`,
          opacity: darkMode ? 0.28 : 0.38,
        }}
      />

      {/* 2. Color Washes based on selected floral palette */}
      {theme === 'lotus' && (
        <>
          <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-teal-200/20 via-emerald-100/10 to-transparent dark:from-teal-950/40 dark:via-emerald-950/20 dark:to-transparent" />
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-rose-200/25 dark:bg-rose-900/15 blur-3xl" />
          <div className="absolute bottom-1/3 left-0 w-[600px] h-[600px] rounded-full bg-emerald-200/20 dark:bg-emerald-900/15 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] rounded-full bg-teal-300/15 dark:bg-teal-900/20 blur-3xl" />
        </>
      )}

      {theme === 'rose' && (
        <>
          <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-rose-200/25 via-pink-100/15 to-transparent dark:from-rose-950/40 dark:via-pink-950/20 dark:to-transparent" />
          <div className="absolute top-1/3 right-10 w-[550px] h-[550px] rounded-full bg-rose-300/25 dark:bg-rose-900/20 blur-3xl" />
          <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] rounded-full bg-amber-200/25 dark:bg-amber-900/15 blur-3xl" />
        </>
      )}

      {theme === 'emerald' && (
        <>
          <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-emerald-200/25 via-teal-100/15 to-transparent dark:from-emerald-950/40 dark:via-teal-950/20 dark:to-transparent" />
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-300/25 dark:bg-emerald-900/25 blur-3xl" />
          <div className="absolute bottom-1/3 right-10 w-[550px] h-[550px] rounded-full bg-teal-300/20 dark:bg-teal-900/20 blur-3xl" />
        </>
      )}

      {theme === 'sunset' && (
        <>
          <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-amber-200/25 via-orange-100/15 to-transparent dark:from-amber-950/40 dark:via-orange-950/20 dark:to-transparent" />
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-300/20 dark:bg-amber-900/20 blur-3xl" />
          <div className="absolute bottom-1/4 left-10 w-[550px] h-[550px] rounded-full bg-rose-300/20 dark:bg-rose-900/20 blur-3xl" />
        </>
      )}

      {/* 3. Subtle Decorative Floating Botanical Floral Petals (SVG) */}
      <svg
        className="absolute top-12 left-6 w-28 h-28 text-emerald-500/15 dark:text-emerald-400/15 transform -rotate-12"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M50 0 C65 25 85 40 100 50 C75 65 60 85 50 100 C35 75 15 60 0 50 C25 35 40 15 50 0 Z" />
      </svg>

      <svg
        className="absolute top-1/3 right-8 w-36 h-36 text-rose-400/15 dark:text-rose-400/10 transform rotate-45"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        {/* Blossom Petals */}
        <circle cx="50" cy="30" r="18" />
        <circle cx="70" cy="50" r="18" />
        <circle cx="50" cy="70" r="18" />
        <circle cx="30" cy="50" r="18" />
        <circle cx="50" cy="50" r="12" className="text-amber-400/20" />
      </svg>

      <svg
        className="absolute top-2/3 left-12 w-32 h-32 text-teal-400/15 dark:text-teal-400/10 transform rotate-12"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M50 5 C75 25 90 55 70 85 C50 70 30 70 10 85 C-10 55 25 25 50 5 Z" />
      </svg>

      <svg
        className="absolute bottom-16 right-16 w-40 h-40 text-emerald-400/15 dark:text-emerald-400/10 transform -rotate-45"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="50" cy="25" r="16" />
        <circle cx="75" cy="50" r="16" />
        <circle cx="50" cy="75" r="16" />
        <circle cx="25" cy="50" r="16" />
        <circle cx="50" cy="50" r="10" />
      </svg>

      {/* 4. Fine-grain ambient mesh overlay for soft contrast protection */}
      <div className="absolute inset-0 bg-slate-50/40 dark:bg-slate-950/60 backdrop-blur-[1px]" />
    </div>
  );
};
