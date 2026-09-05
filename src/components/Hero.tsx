import React from 'react';
import { Download, Mail, ArrowDown, Sparkles, MapPin, CheckCircle2, Coffee, Bot, Code, ShoppingBag, Camera } from 'lucide-react';
import { Language, PersonalInfo, SocialLinks } from '../types/portfolio';
import { uiTranslations } from '../data/translations';
import { SocialIconsBar } from './SocialIconsBar';

interface HeroProps {
  lang: Language;
  personalInfo: PersonalInfo;
  socialLinks: SocialLinks;
  onOpenCv?: () => void;
  onOpenPhotoEditor?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, personalInfo, socialLinks, onOpenCv, onOpenPhotoEditor }) => {
  const t = uiTranslations[lang];

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle background ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-teal-500/10 dark:bg-teal-500/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-emerald-500/10 dark:bg-emerald-500/10 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Column: Intro & Call to Actions */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status Badge */}
            {personalInfo.availableForHire && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{t.hero.badge}</span>
                <Sparkles className="w-3.5 h-3.5 text-emerald-500 ml-0.5" />
              </div>
            )}

            {/* 2-Line Client Welcoming Prompt */}
            {personalInfo.welcomeMessage && (
              <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-white/85 dark:bg-slate-800/85 backdrop-blur-md border border-rose-200/80 dark:border-rose-900/50 shadow-sm max-w-2xl text-left transition-all hover:border-rose-300 dark:hover:border-rose-800">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 text-white flex items-center justify-center shrink-0 shadow-sm text-lg select-none">
                    👋
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                      {personalInfo.welcomeMessage.line1[lang]}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {personalInfo.welcomeMessage.line2[lang]}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Greeting */}
            <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400 mb-2">
              {t.hero.greeting}
            </p>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
              <span className="text-slate-900 dark:text-white">
                {personalInfo.name[lang]}
              </span>
            </h1>

            {/* Professional Role / Title */}
            <h2 className="text-xl sm:text-2xl font-semibold text-teal-600 dark:text-teal-400 mb-3 max-w-2xl">
              {personalInfo.title[lang]}
            </h2>

            {/* 4 Core Pillars Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-semibold border border-teal-500/20">
                <Bot className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                {lang === 'bn' ? 'এআই অটোমেশন' : 'AI Automation'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-xs font-semibold border border-cyan-500/20">
                <Code className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                {lang === 'bn' ? 'ওয়েব ডেভেলপমেন্ট' : 'Web Dev'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-semibold border border-amber-500/20">
                <ShoppingBag className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {lang === 'bn' ? 'আমাজন এফবিএ মেন্টর' : 'Amazon Mentor'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-bold border border-rose-500/30 shadow-xs">
                <Coffee className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                {lang === 'bn' ? '☕ বারিস্তা ট্রেইনার ও মেন্টর' : '☕ Barista Trainer & Mentor'}
              </span>
            </div>

            {/* Tagline / Brief Intro */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-6">
              {personalInfo.tagline[lang]}
            </p>

            {/* Location Tag */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 text-teal-800 dark:text-teal-300">
                <MapPin className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                <span>{personalInfo.location[lang]}</span>
              </div>
              {personalInfo.permanentLocation && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>{personalInfo.permanentLocation[lang]}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8">
              <a
                href="#about"
                id="hero-about-btn"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-700 rounded-xl shadow-sm transition-all hover:shadow hover:-translate-y-0.5 active:translate-y-0"
              >
                {t.hero.aboutBtn}
                <ArrowDown className="w-4 h-4 ml-2" />
              </a>

              <a
                href="#contact"
                id="hero-contact-btn"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Mail className="w-4 h-4 mr-2 text-teal-600 dark:text-teal-400" />
                {t.hero.contactBtn}
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                id="hero-cv-btn"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900/50 border border-teal-200 dark:border-teal-800/60 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Download className="w-4 h-4 mr-2" />
                {t.hero.downloadCv}
              </button>
            </div>

            {/* Social Media Link Icons Strip */}
            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'সোশ্যাল প্রোফাইল:' : 'Connect on:'}
              </span>
              <SocialIconsBar socialLinks={socialLinks} />
            </div>
          </div>

          {/* Right Column: Profile Picture & Interactive Stats Card */}
          <div className="flex-1 flex justify-center lg:justify-end relative">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              
              {/* Decorative floral gradient border frame */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-rose-400 via-teal-400 to-amber-300 p-1 shadow-2xl rotate-1 group-hover:rotate-0 transition-transform duration-300">
                <div
                  onClick={onOpenPhotoEditor}
                  className="group/avatar w-full h-full rounded-[22px] overflow-hidden bg-slate-100 dark:bg-slate-800 relative cursor-pointer"
                  title={lang === 'bn' ? 'ছবি পরিবর্তন বা এডিট করতে ক্লিক করুন' : 'Click to change or edit photo'}
                >
                  <img
                    src={personalInfo.avatarUrl}
                    alt={personalInfo.name[lang]}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover/avatar:scale-105"
                    onError={(e) => {
                      // Fallback to public avatar if needed
                      (e.target as HTMLImageElement).src = '/avatar.jpg';
                    }}
                  />

                  {/* Hover Overlay with Camera Icon */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-2 backdrop-blur-[2px]">
                    <div className="w-10 h-10 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center mb-1 shadow-lg border border-white/40">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-center drop-shadow-md">
                      {lang === 'bn' ? 'ছবি এডিট করুন' : 'Edit Photo'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Floral Blossom Tag on Avatar Corner */}
              <div className="absolute -top-3 -left-3 w-9 h-9 rounded-full bg-white dark:bg-slate-800 shadow-md border border-rose-200 dark:border-rose-900/60 flex items-center justify-center text-lg select-none">
                🌸
              </div>

              {/* Floating Verified Badge */}
              <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5 bg-white dark:bg-slate-800 p-3 sm:p-4 rounded-2xl shadow-lg border border-slate-200/80 dark:border-slate-700 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {lang === 'bn' ? 'অভিজ্ঞতা' : 'Experience'}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {personalInfo.yearsOfExperience}
                  </div>
                </div>
              </div>

              {/* Floating Projects Badge */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-white dark:bg-slate-800 p-3 sm:p-4 rounded-2xl shadow-lg border border-slate-200/80 dark:border-slate-700 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {lang === 'bn' ? 'সম্পন্ন প্রজেক্ট' : 'Completed'}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {personalInfo.projectsCompleted}
                  </div>
                </div>
              </div>

              {/* Edit Photo Trigger Button */}
              {onOpenPhotoEditor && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={onOpenPhotoEditor}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 dark:bg-slate-800/90 hover:bg-teal-50 dark:hover:bg-teal-950/50 text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 text-xs font-semibold border border-slate-200/90 dark:border-slate-700 shadow-sm transition-all cursor-pointer hover:shadow hover:-translate-y-0.5"
                  >
                    <Camera className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    <span>{lang === 'bn' ? 'ছবি পরিবর্তন বা এডিট করুন' : 'Change or Edit Photo'}</span>
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
