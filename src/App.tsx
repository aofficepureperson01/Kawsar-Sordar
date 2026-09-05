import React, { useState, useEffect } from 'react';
import { initialPortfolioData } from './data/portfolioData';
import { Language } from './types/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { EditGuideModal } from './components/EditGuideModal';
import { CvResumeModal } from './components/CvResumeModal';
import { FloralBackground, FloralTheme } from './components/FloralBackground';
import { FloatingPetals } from './components/FloatingPetals';

export default function App() {
  // Language State: defaults to Bengali ('bn') with toggle support
  const [lang, setLang] = useState<Language>('bn');

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Floral Background Theme State: 'lotus' | 'rose' | 'emerald' | 'sunset'
  const [floralTheme, setFloralTheme] = useState<FloralTheme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-floral-theme') as FloralTheme;
      if (saved) return saved;
    }
    return 'lotus';
  });

  // Floating petals animation toggle
  const [showPetals, setShowPetals] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-floral-petals');
      if (saved !== null) return saved === 'true';
    }
    return true;
  });

  // In-app interactive editing guide modal state
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // In-app interactive CV / Resume modal state
  const [isCvOpen, setIsCvOpen] = useState(false);

  // Sync floral theme to localStorage
  useEffect(() => {
    localStorage.setItem('portfolio-floral-theme', floralTheme);
  }, [floralTheme]);

  // Sync petals toggle to localStorage
  useEffect(() => {
    localStorage.setItem('portfolio-floral-petals', String(showPetals));
  }, [showPetals]);

  // Sync dark mode class on HTML root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [darkMode]);

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const {
    personalInfo,
    socialLinks,
    experiences,
    education,
    skills,
    projects,
    certificates,
  } = initialPortfolioData;

  return (
    <div className="relative min-h-screen bg-transparent text-slate-800 dark:text-slate-100 transition-colors duration-300 font-sans flex flex-col selection:bg-rose-500 selection:text-white">
      {/* Dynamic Floral Background & Color Palette */}
      <FloralBackground darkMode={darkMode} theme={floralTheme} />

      {/* Floating Petals Layer */}
      {showPetals && <FloatingPetals theme={floralTheme} />}

      {/* Navigation Bar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        personalInfo={personalInfo}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenCv={() => setIsCvOpen(true)}
        floralTheme={floralTheme}
        setFloralTheme={setFloralTheme}
        showPetals={showPetals}
        setShowPetals={setShowPetals}
      />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          lang={lang}
          personalInfo={personalInfo}
          socialLinks={socialLinks}
          onOpenCv={() => setIsCvOpen(true)}
        />

        {/* 2. About Me Section */}
        <About
          lang={lang}
          personalInfo={personalInfo}
        />

        {/* 3. Work Experience Section */}
        <Experience
          lang={lang}
          experiences={experiences}
        />

        {/* 4. Education Section */}
        <Education
          lang={lang}
          education={education}
        />

        {/* 5. Skills Section */}
        <Skills
          lang={lang}
          skills={skills}
        />

        {/* 6. Projects Section */}
        <Projects
          lang={lang}
          projects={projects}
        />

        {/* 7. Certificates Section */}
        <Certificates
          lang={lang}
          certificates={certificates}
        />

        {/* 8. Contact Section */}
        <Contact
          lang={lang}
          personalInfo={personalInfo}
          socialLinks={socialLinks}
        />
      </main>

      {/* Footer */}
      <Footer
        lang={lang}
        personalInfo={personalInfo}
        socialLinks={socialLinks}
      />

      {/* User Editing Guide Modal */}
      <EditGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        lang={lang}
      />

      {/* Interactive Printable CV / Resume Modal */}
      <CvResumeModal
        isOpen={isCvOpen}
        onClose={() => setIsCvOpen(false)}
        lang={lang}
        personalInfo={personalInfo}
        experiences={experiences}
        education={education}
        certificates={certificates}
        skills={skills}
      />
    </div>
  );
}
