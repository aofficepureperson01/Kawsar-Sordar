import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { Language, PersonalInfo, SocialLinks } from '../types/portfolio';
import { uiTranslations } from '../data/translations';
import { SocialIconsBar } from './SocialIconsBar';

interface FooterProps {
  lang: Language;
  personalInfo: PersonalInfo;
  socialLinks: SocialLinks;
}

export const Footer: React.FC<FooterProps> = ({ lang, personalInfo, socialLinks }) => {
  const t = uiTranslations[lang];
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  return (
    <footer className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-100 dark:border-slate-800/80">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
              {lang === 'bn' ? 'কা' : 'K'}
            </div>
            <div>
              <span className="font-bold text-base text-slate-900 dark:text-white">
                {personalInfo.name[lang]}
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {personalInfo.title[lang]}
              </p>
            </div>
          </div>

          {/* Nav quick links */}
          <nav className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <SocialIconsBar socialLinks={socialLinks} iconSize="w-4 h-4" />
        </div>

        {/* Bottom copyright + Back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1">
            <span>© {currentYear} {personalInfo.name[lang]}.</span>
            <span>{t.footer.rights}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline flex items-center gap-1">
              {t.footer.designedWith}
            </span>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold transition-colors"
              aria-label={t.footer.backToTop}
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
