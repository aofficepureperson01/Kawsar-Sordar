import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe, HelpCircle, FileText } from 'lucide-react';
import { Language, PersonalInfo } from '../types/portfolio';
import { uiTranslations } from '../data/translations';
import { ThemeSelector } from './ThemeSelector';
import { FloralTheme } from './FloralBackground';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  personalInfo: PersonalInfo;
  onOpenGuide: () => void;
  onOpenCv?: () => void;
  floralTheme: FloralTheme;
  setFloralTheme: (theme: FloralTheme) => void;
  showPetals: boolean;
  setShowPetals: (show: boolean | ((prev: boolean) => boolean)) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  darkMode,
  setDarkMode,
  personalInfo,
  onOpenGuide,
  onOpenCv,
  floralTheme,
  setFloralTheme,
  showPetals,
  setShowPetals,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = uiTranslations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#experience', label: t.nav.experience },
    { href: '#education', label: t.nav.education },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#certificates', label: t.nav.certificates },
    { href: '#contact', label: t.nav.contact },
  ];

  const toggleLanguage = () => {
    setLang(lang === 'bn' ? 'en' : 'bn');
  };

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-800/80 py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#home"
          id="brand-logo-link"
          className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-lg p-1"
          aria-label={personalInfo.name[lang]}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-teal-500/20 group-hover:scale-105 transition-transform">
            {lang === 'bn' ? 'কা' : 'K'}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight text-slate-900 dark:text-white tracking-tight">
              {personalInfo.name[lang]}
            </span>
            <span className="text-xs text-teal-600 dark:text-teal-400 font-medium tracking-wide">
              {lang === 'bn' ? 'পোর্টফোলিও' : 'Portfolio'}
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side action controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Floral Theme Selector */}
          <ThemeSelector
            lang={lang}
            currentTheme={floralTheme}
            onSelectTheme={setFloralTheme}
            showPetals={showPetals}
            onTogglePetals={() => setShowPetals((prev) => !prev)}
          />

          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            id="lang-toggle-btn"
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
            title={lang === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            id="theme-toggle-btn"
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Editing Guide Button */}
          <button
            onClick={onOpenGuide}
            id="guide-toggle-btn"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900/50 rounded-lg border border-teal-200/80 dark:border-teal-800/80 transition-colors"
            title={t.nav.editGuide}
          >
            <HelpCircle className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>{t.nav.editGuide}</span>
          </button>

          {/* CV Button */}
          <button
            type="button"
            onClick={onOpenCv}
            id="nav-cv-btn"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.nav.resume}</span>
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            id="mobile-menu-btn"
            className="lg:hidden p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div
          id="mobile-drawer-menu"
          className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 shadow-xl transition-all"
        >
          <div className="flex flex-col space-y-1.5 mt-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenGuide();
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 rounded-lg border border-teal-200 dark:border-teal-800"
              >
                <HelpCircle className="w-4 h-4" />
                <span>{t.nav.editGuide}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenCv?.();
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{t.nav.resume}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
