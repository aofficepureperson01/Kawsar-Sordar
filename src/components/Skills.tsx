import React, { useState } from 'react';
import { Code2, Wrench, Users, Languages, Check } from 'lucide-react';
import { Language, SkillCategory } from '../types/portfolio';
import { uiTranslations } from '../data/translations';

interface SkillsProps {
  lang: Language;
  skills: SkillCategory[];
}

export const Skills: React.FC<SkillsProps> = ({ lang, skills }) => {
  const t = uiTranslations[lang];
  const [activeTab, setActiveTab] = useState<string>('all');

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'tech':
        return Code2;
      case 'tools':
        return Wrench;
      case 'soft':
        return Users;
      case 'languages':
        return Languages;
      default:
        return Code2;
    }
  };

  const displayedCategories =
    activeTab === 'all' ? skills : skills.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-semibold tracking-wide uppercase mb-3 border border-teal-200/60 dark:border-teal-800/60">
            {t.skills.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            {t.skills.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-slate-900 dark:bg-teal-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {lang === 'bn' ? 'সকল দক্ষতা' : 'All Competencies'}
          </button>

          {skills.map((cat) => {
            const IconComponent = getCategoryIcon(cat.id);
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-slate-900 dark:bg-teal-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{cat.title[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedCategories.map((category) => {
            const IconComponent = getCategoryIcon(category.id);
            return (
              <div
                key={category.id}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-700/80">
                  <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {category.title[lang]}
                  </h3>
                </div>

                {/* Progress bars list */}
                <div className="space-y-4">
                  {category.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between text-xs sm:text-sm font-medium mb-1.5">
                        <span className="text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-teal-500" />
                          {skill.name}
                        </span>
                        <span className="text-teal-600 dark:text-teal-400 font-bold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
