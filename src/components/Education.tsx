import React from 'react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { Language, Education as EducationType } from '../types/portfolio';
import { uiTranslations } from '../data/translations';

interface EducationProps {
  lang: Language;
  education: EducationType[];
}

export const Education: React.FC<EducationProps> = ({ lang, education }) => {
  const t = uiTranslations[lang];

  return (
    <section id="education" className="py-20 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-semibold tracking-wide uppercase mb-3 border border-teal-200/60 dark:border-teal-800/60">
            {t.education.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            {t.education.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {t.education.subtitle}
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {education.map((item, idx) => (
            <div
              key={item.id || idx}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700 hover:border-teal-500/50 dark:hover:border-teal-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    {item.period[lang]}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                  {item.degree[lang]}
                </h3>

                <div className="text-sm font-semibold text-teal-700 dark:text-teal-400 mb-1 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{item.institution[lang]}</span>
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  {item.department[lang]}
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {item.details[lang]}
                </p>
              </div>

              {/* Result Pill */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/80 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.education.resultLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60">
                  <Award className="w-3.5 h-3.5 text-emerald-500" />
                  {item.result[lang]}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
