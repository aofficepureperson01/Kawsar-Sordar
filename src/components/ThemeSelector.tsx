import React, { useState } from 'react';
import { Sparkles, Flower2, Check, Palette } from 'lucide-react';
import { FloralTheme } from './FloralBackground';
import { Language } from '../types/portfolio';

interface ThemeSelectorProps {
  lang: Language;
  currentTheme: FloralTheme;
  onSelectTheme: (theme: FloralTheme) => void;
  showPetals: boolean;
  onTogglePetals: () => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  lang,
  currentTheme,
  onSelectTheme,
  showPetals,
  onTogglePetals,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const themeOptions: {
    id: FloralTheme;
    nameBn: string;
    nameEn: string;
    emoji: string;
    colors: string;
    descriptionBn: string;
    descriptionEn: string;
  }[] = [
    {
      id: 'lotus',
      nameBn: 'পদ্ম ও জুঁই ফুল (Lotus & Jasmine)',
      nameEn: 'Lotus & White Jasmine',
      emoji: '🪷',
      colors: 'from-emerald-400 via-teal-300 to-rose-300',
      descriptionBn: 'কোমল সাদা ফুল, পদ্ম পাপড়ি ও স্নিগ্ধ সবুজ পাতা',
      descriptionEn: 'Soft white jasmine, lotus petals & soothing sage leaves',
    },
    {
      id: 'rose',
      nameBn: 'গোলাপ ও ব্লুম (Rose & Blush Bloom)',
      nameEn: 'Rose & Blossom Bloom',
      emoji: '🌸',
      colors: 'from-rose-400 via-pink-400 to-amber-300',
      descriptionBn: 'উষ্ণ গোলাপের পাপড়ি ও মৃদু গোলাপি আভা',
      descriptionEn: 'Delicate pink rose petals and warm floral ambience',
    },
    {
      id: 'emerald',
      nameBn: 'সবুজ বোটানিক্যাল গার্ডেন (Emerald Botanical)',
      nameEn: 'Emerald Garden & Foliage',
      emoji: '🌿',
      colors: 'from-emerald-500 via-teal-400 to-lime-300',
      descriptionBn: 'প্রাকৃতিক তাজা পাতা ও কফি বাগানের সতেজতা',
      descriptionEn: 'Lush botanical greenery and coffee garden freshness',
    },
    {
      id: 'sunset',
      nameBn: 'গোল্ডেন সানসেট ফ্লোরা (Golden Sunset Flora)',
      nameEn: 'Golden Sunset Blossom',
      emoji: '🌻',
      colors: 'from-amber-500 via-orange-400 to-rose-400',
      descriptionBn: 'সূর্যমুখী ও সোনালী সন্ধ্যার স্নিগ্ধ ফুলের ছোঁয়া',
      descriptionEn: 'Golden amber glow and vibrant dusk floral charm',
    },
  ];

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        id="floral-theme-btn"
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 rounded-lg border border-rose-200/80 dark:border-rose-800/80 transition-all shadow-sm active:scale-95 cursor-pointer"
        title={lang === 'bn' ? 'ব্যাকগ্রাউন্ড ও ফুলের কালার পরিবর্তন' : 'Change Floral Background & Theme'}
        aria-expanded={isOpen}
      >
        <Flower2 className="w-4 h-4 text-rose-500 animate-spin-slow" />
        <span className="hidden sm:inline">
          {lang === 'bn' ? 'ফুলের ডিজাইন' : 'Floral Theme'}
        </span>
      </button>

      {/* Popover Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-rose-100 dark:border-slate-800 p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {lang === 'bn' ? 'ফুলের ব্যাকগ্রাউন্ড স্টাইল' : 'Floral Theme Style'}
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    {lang === 'bn' ? 'পছন্দের ফুলের কালার বাছাই করুন' : 'Select your favorite floral mood'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
              >
                ✕
              </button>
            </div>

            {/* Theme list */}
            <div className="space-y-2 mb-3">
              {themeOptions.map((opt) => {
                const isSelected = currentTheme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onSelectTheme(opt.id);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 shadow-sm'
                        : 'border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm shadow-inner bg-gradient-to-tr" style={{ minWidth: '1.75rem' }}>
                        <span>{opt.emoji}</span>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                          <span>{lang === 'bn' ? opt.nameBn : opt.nameEn}</span>
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                          {lang === 'bn' ? opt.descriptionBn : opt.descriptionEn}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${opt.colors}`} />
                      {isSelected && (
                        <Check className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Floating Petals Toggle */}
            <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                {lang === 'bn' ? 'ফুলের ভাসমান পাপড়ি (Petals)' : 'Floating Petals'}
              </span>
              <button
                type="button"
                onClick={onTogglePetals}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                  showPetals ? 'bg-rose-500' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                    showPetals ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
