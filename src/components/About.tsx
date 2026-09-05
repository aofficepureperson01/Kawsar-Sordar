import React from 'react';
import { Target, Heart, Award, CheckCircle, Mail, MapPin, Phone, Briefcase, Coffee, Sparkles, Globe } from 'lucide-react';
import { Language, PersonalInfo } from '../types/portfolio';
import { uiTranslations } from '../data/translations';

interface AboutProps {
  lang: Language;
  personalInfo: PersonalInfo;
}

export const About: React.FC<AboutProps> = ({ lang, personalInfo }) => {
  const t = uiTranslations[lang];

  return (
    <section id="about" className="py-20 bg-slate-100/30 dark:bg-slate-900/30 border-y border-slate-200/40 dark:border-slate-800/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-semibold tracking-wide uppercase mb-3 border border-teal-200/60 dark:border-teal-800/60">
            {t.about.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            {t.about.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {t.about.subtitle}
          </p>
        </div>

        {/* Main Grid: Story + Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Bio & Story (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-700/80">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                {lang === 'bn' ? 'আমার গল্প ও পরিচয়' : 'My Story & Background'}
              </h3>
              
              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                {personalInfo.aboutBio[lang].map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Career Goals */}
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-700/80">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t.about.careerGoalTitle}
                </h4>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {personalInfo.careerGoals[lang]}
              </p>
            </div>

            {/* Interests & Hobbies */}
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-700/80">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                  <Heart className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t.about.interestsTitle}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {personalInfo.interests[lang].map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 text-sm font-medium border border-slate-200/80 dark:border-slate-600/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Personal Specs & Key Stats (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* High Impact Numbers */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm text-center">
                <div className="text-3xl font-extrabold text-teal-600 dark:text-teal-400 mb-1">
                  {personalInfo.yearsOfExperience}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {t.about.expBadge}
                </div>
              </div>

              <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm text-center">
                <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mb-1">
                  {personalInfo.projectsCompleted}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {t.about.projectsBadge}
                </div>
              </div>
            </div>

            {/* Quick Profile Overview Card */}
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 sm:p-7 shadow-sm border border-slate-200/80 dark:border-slate-700/80">
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-5 pb-3 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span>{t.about.personalDetails}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </h4>

              <ul className="space-y-4 text-sm">
                <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    {lang === 'bn' ? 'বর্তমান অবস্থান' : 'Current Location'}
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm text-right">
                    {personalInfo.location[lang]}
                  </span>
                </li>

                {personalInfo.permanentLocation && (
                  <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1">
                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      {lang === 'bn' ? 'স্থায়ী ঠিকানা' : 'Permanent Address'}
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm text-right">
                      {personalInfo.permanentLocation[lang]}
                    </span>
                  </li>
                )}

                <li className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    {t.about.email}
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="font-medium text-teal-600 dark:text-teal-400 hover:underline truncate max-w-[190px]"
                  >
                    {personalInfo.email}
                  </a>
                </li>

                <li className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    {t.about.phone}
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {personalInfo.phone}
                  </span>
                </li>

                <li className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    {t.about.availability}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                    <CheckCircle className="w-3.5 h-3.5" />
                    {t.about.availableStatus}
                  </span>
                </li>

                {/* Spoken Languages */}
                <li className="flex flex-col gap-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                    <Globe className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    {lang === 'bn' ? 'ভাষাগত দক্ষতা (Spoken Languages)' : 'Spoken Languages'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200 text-xs font-medium">
                      🇧🇩 {lang === 'bn' ? 'বাংলা (মাতৃভাষা)' : 'Bengali (Native)'}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200 text-xs font-medium">
                      🇬🇧 {lang === 'bn' ? 'ইংরেজি (সাবলীল)' : 'English (Fluent)'}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800/80 text-xs font-semibold">
                      🇮🇳 {lang === 'bn' ? 'হিন্দি (স্পোকেন / Spoken)' : 'Hindi (Spoken)'}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200 text-xs font-medium">
                      🇸🇦 {lang === 'bn' ? 'আরবি (কর্মক্ষেত্র)' : 'Arabic (Workplace)'}
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Focus banner */}
            <div className="rounded-2xl p-6 bg-gradient-to-br from-teal-600 to-emerald-700 text-white shadow-md">
              <div className="flex items-start gap-3">
                <Award className="w-6 h-6 shrink-0 mt-1 text-teal-200" />
                <div>
                  <h5 className="font-bold text-base mb-1">
                    {lang === 'bn' ? 'কোয়ালিটি ও পারফরম্যান্স ফার্স্ট' : 'Quality & Performance First'}
                  </h5>
                  <p className="text-xs text-teal-100 leading-relaxed">
                    {lang === 'bn'
                      ? 'প্রতিটি প্রজেক্টে সর্বোচ্চ সিকিউরিটি, অ্যাক্সেসিবিলিটি এবং আধুনিক কোডিং স্ট্যান্ডার্ড বজায় রাখার নিশ্চয়তা।'
                      : 'Dedicated to writing maintainable, clean code with top-tier accessibility, security, and lightning-fast web performance.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Barista Trainer & Physical Skills Mentorship Feature Card */}
            <div className="rounded-2xl p-6 bg-gradient-to-br from-amber-600/90 to-rose-700/90 text-white shadow-md backdrop-blur-md border border-amber-400/30">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white/20 text-white shrink-0 mt-0.5">
                  <Coffee className="w-6 h-6" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-amber-100 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                    <Sparkles className="w-3 h-3" />
                    {lang === 'bn' ? 'ফিজিক্যাল স্কিলস ও মেন্টরশিপ' : 'Physical Craft & Mentorship'}
                  </div>
                  <h5 className="font-bold text-base mb-1.5 text-white">
                    {lang === 'bn'
                      ? 'প্রফেশনাল বারিস্তা ট্রেইনার ও ক্যাফে মেন্টর'
                      : 'Professional Barista Trainer & Cafe Mentor'}
                  </h5>
                  <p className="text-xs text-amber-50 leading-relaxed">
                    {lang === 'bn'
                      ? 'নতুন বারিস্তাদের এসপ্রেসো ডায়াল-ইন, পারফেক্ট ল্যাটে আর্ট ও ম্যানুয়াল ব্রিউইংয়ের হাতে-কলমে ট্রেইনিং প্রদান এবং ক্যাফে স্টাফ মেন্টরিংয়ে প্রস্তুত।'
                      : 'Available for on-site barista staff training, precision espresso extraction coaching, latte art masterclasses, and specialty cafe consultancy.'}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
