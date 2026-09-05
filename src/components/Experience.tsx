import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Coffee, Bot, Code, ShoppingBag } from 'lucide-react';
import { Language, Experience as ExperienceType } from '../types/portfolio';
import { uiTranslations } from '../data/translations';

interface ExperienceProps {
  lang: Language;
  experiences: ExperienceType[];
}

export const Experience: React.FC<ExperienceProps> = ({ lang, experiences }) => {
  const t = uiTranslations[lang];

  const getExperienceIcon = (id: string) => {
    switch (id) {
      case 'exp-barista':
        return Coffee;
      case 'exp-ai-auto':
        return Bot;
      case 'exp-web-dev':
        return Code;
      case 'exp-amazon-mentor':
        return ShoppingBag;
      default:
        return Briefcase;
    }
  };

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-semibold tracking-wide uppercase mb-3 border border-teal-200/60 dark:border-teal-800/60">
            {t.experience.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            {t.experience.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {t.experience.subtitle}
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical Timeline Guide Line */}
          <div className="hidden md:block absolute left-8 top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-800" />

          <div className="space-y-10">
            {experiences.map((exp, index) => {
              const ExpIcon = getExperienceIcon(exp.id);
              const isBarista = exp.id === 'exp-barista';

              return (
                <div
                  key={exp.id || index}
                  className="relative flex flex-col md:flex-row items-start gap-6 md:gap-10 group"
                >
                  {/* Timeline Icon / Node */}
                  <div
                    className={`hidden md:flex items-center justify-center w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 border-2 ${
                      isBarista
                        ? 'border-amber-500 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500'
                        : 'border-teal-500 text-teal-600 dark:text-teal-400 group-hover:bg-teal-500'
                    } shadow-md shrink-0 z-10 group-hover:scale-110 group-hover:text-white transition-all duration-300`}
                  >
                    <ExpIcon className="w-6 h-6" />
                  </div>

                  {/* Experience Card */}
                  <div
                    className={`flex-1 w-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-sm border ${
                      isBarista
                        ? 'border-amber-200/80 dark:border-amber-700/60 hover:border-amber-500'
                        : 'border-slate-200/80 dark:border-slate-700/80 hover:border-teal-500/50'
                    } transition-all duration-300`}
                  >
                  
                  {/* Top Meta info: Role & Company */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-4 border-b border-slate-100 dark:border-slate-700/80">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {exp.role[lang]}
                      </h3>
                      <div className="text-base font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        {exp.period[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                        <MapPin className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        {exp.location[lang]}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                    {exp.description[lang]}
                  </p>

                  {/* Key Responsibilities & Achievements */}
                  {exp.responsibilities[lang]?.length > 0 && (
                    <div className="mb-5">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2.5">
                        {t.experience.keyResponsibilities}
                      </h4>
                      <ul className="space-y-2">
                        {exp.responsibilities[lang].map((resp, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech stack badges */}
                  {exp.technologies?.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-700/60">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
                        {t.experience.technologiesUsed}
                      </span>
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            );
          })}
          </div>

        </div>

      </div>
    </section>
  );
};
