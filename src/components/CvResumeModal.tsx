import React from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Globe, Award, Briefcase, GraduationCap, CheckCircle2, Coffee, Bot, Code, ShoppingCart, Facebook } from 'lucide-react';
import { Language, PersonalInfo, Experience, Education, Certificate, SkillCategory } from '../types/portfolio';
import { uiTranslations } from '../data/translations';

interface CvResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  certificates: Certificate[];
  skills: SkillCategory[];
}

export const CvResumeModal: React.FC<CvResumeModalProps> = ({
  isOpen,
  onClose,
  lang,
  personalInfo,
  experiences,
  education,
  certificates,
  skills,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="cv-resume-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto max-h-[92vh] flex flex-col print:max-h-none print:overflow-visible print:border-none print:shadow-none print:my-0 print:p-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Action Toolbar (Hidden in Print) */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse" />
              {lang === 'bn' ? 'কাউসার সরদার - অফিসিয়াল সিভি / রিজিউমে' : 'Kawsar Sordar - Official CV / Resume'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              id="cv-print-button"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>{lang === 'bn' ? 'প্রিন্ট / PDF সংরক্ষণ' : 'Print / Save as PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Document Content */}
        <div className="p-6 sm:p-10 overflow-y-auto print:overflow-visible print:p-0 space-y-8 text-slate-800 dark:text-slate-200 print:text-black">
          
          {/* CV Header */}
          <div className="border-b-2 border-teal-600 pb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name[lang]}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-teal-500 shadow-sm print:w-16 print:h-16"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/avatar.jpg';
                  }}
                />
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white print:text-black tracking-tight">
                    {personalInfo.name[lang]}
                  </h1>
                  <p className="text-sm sm:text-base font-semibold text-teal-600 dark:text-teal-400 print:text-teal-800 mt-1">
                    {personalInfo.title[lang]}
                  </p>
                </div>
              </div>

              {/* Contact Information Quick Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 print:text-slate-800">
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="flex items-center gap-2 hover:text-teal-600 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                  <span className="font-mono font-medium">{personalInfo.phone}</span>
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 hover:text-teal-600 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                  <span className="font-mono">{personalInfo.email}</span>
                </a>

                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                  <span>
                    <strong className="font-semibold">{lang === 'bn' ? 'বর্তমান: ' : 'Current: '}</strong>
                    {personalInfo.location[lang]}
                  </span>
                </div>

                {personalInfo.permanentLocation && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>
                      <strong className="font-semibold">{lang === 'bn' ? 'স্থায়ী: ' : 'Permanent: '}</strong>
                      {personalInfo.permanentLocation[lang]}
                    </span>
                  </div>
                )}

                <a
                  href="https://www.facebook.com/share/19DNhQv1Vb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-blue-600 transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                  <span className="font-mono">facebook.com/share/19DNhQv1Vb/</span>
                </a>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 print:text-teal-800 border-b border-slate-200 dark:border-slate-800 pb-1 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-600" />
              {lang === 'bn' ? 'পেশাদার সারসংক্ষেপ (Professional Summary)' : 'Professional Summary'}
            </h2>
            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-slate-800 leading-relaxed space-y-2">
              <p>
                {lang === 'bn'
                  ? 'কাউসার সরদার—মুলাদী, বরিশাল, বাংলাদেশের অধিবাসী এবং বর্তমানে সৌদি আরবের ইয়ানবুতে (কিং খালিদ রোড) দ্য কফি ফ্যাক্টরি (THE COFFEE FACTORY)-তে কর্মরত একজন উচ্চ দক্ষ বহুমুখী পেশাদার। এআই অটোমেশন (Make.com, n8n, Zapier, OpenAI), আধুনিক ওয়েব ডেভেলপমেন্ট (React, JavaScript, Tailwind, Node.js), আমাজন এফবিএ ই-কমার্স মেন্টরশিপ এবং স্পেশালিটি কফি মেকিংয়ে অভিজ্ঞ প্রফেশনাল বারিস্তা (Physical Experience) হিসেবে সুনামের সাথে সেবা প্রদান করছেন।'
                  : 'Kawsar Sordar is a versatile professional originating from Muladi, Barishal, Bangladesh and currently working at THE COFFEE FACTORY on King Khalid Road, Yanbu, Saudi Arabia. Skilled in AI Automation (Make.com, n8n, OpenAI API), Modern Web Development (React, TypeScript, Tailwind CSS), Amazon FBA Mentorship, and hands-on physical experience as a certified Professional Specialty Barista.'}
              </p>
            </div>
          </div>

          {/* Key Pillars & Core Competencies */}
          <div>
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 print:text-teal-800 border-b border-slate-200 dark:border-slate-800 pb-1 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-600" />
              {lang === 'bn' ? 'প্রধান কর্মক্ষেত্র ও বিশেষত্ব (Core Competencies)' : 'Core Competencies & Expertise'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 print:border-slate-300">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white print:text-black mb-1">
                  <Bot className="w-4 h-4 text-teal-600" />
                  <span>AI Automation</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 print:text-slate-700">
                  Make.com, n8n, Zapier, OpenAI API, Custom GPTs, Webhooks, CRM Sync
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 print:border-slate-300">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white print:text-black mb-1">
                  <Code className="w-4 h-4 text-teal-600" />
                  <span>Web Development</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 print:text-slate-700">
                  React.js, JavaScript (ES6+), TypeScript, Tailwind CSS, Node.js APIs
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 print:border-slate-300">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white print:text-black mb-1">
                  <ShoppingCart className="w-4 h-4 text-teal-600" />
                  <span>Amazon Mentor</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 print:text-slate-700">
                  Amazon FBA Private Label, Helium 10, Listing SEO, PPC Campaigns
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 print:border-slate-300">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white print:text-black mb-1">
                  <Coffee className="w-4 h-4 text-teal-600" />
                  <span>Professional Barista</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 print:text-slate-700">
                  Espresso Dial-in, Latte Art, Manual V60/Chemex, Sensory Hospitality
                </p>
              </div>

            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 print:text-teal-800 border-b border-slate-200 dark:border-slate-800 pb-1 mb-4 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-teal-600" />
              {lang === 'bn' ? 'কাজের অভিজ্ঞতা (Work Experience)' : 'Work Experience'}
            </h2>

            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="border-l-2 border-teal-500 pl-4 space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white print:text-black">
                      {exp.role[lang]}
                    </h3>
                    <span className="text-xs font-medium text-teal-600 dark:text-teal-400 print:text-teal-800">
                      {exp.period[lang]}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 print:text-slate-700">
                    <span className="font-medium text-slate-800 dark:text-slate-200 print:text-black">{exp.company}</span>
                    <span>•</span>
                    <span>{exp.location[lang]}</span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 print:text-slate-800">
                    {exp.description[lang]}
                  </p>

                  <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 print:text-slate-700 space-y-0.5 pt-1">
                    {exp.responsibilities[lang].map((resp, idx) => (
                      <li key={idx} className="leading-snug">{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications and Credentials */}
          <div>
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 print:text-teal-800 border-b border-slate-200 dark:border-slate-800 pb-1 mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-teal-600" />
              {lang === 'bn' ? 'সনদপত্র ও সার্টিফিকেশন (Certificates & Credentials)' : 'Certifications & Credentials'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {certificates.map((cert) => (
                <div key={cert.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 print:border-slate-300">
                  <div className="font-bold text-slate-900 dark:text-white print:text-black">
                    {cert.title[lang]}
                  </div>
                  <div className="text-[11px] text-teal-600 dark:text-teal-400 print:text-teal-800 font-medium mt-0.5">
                    {cert.issuer[lang]} ({cert.issueDate[lang]})
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono mt-1">
                    ID: {cert.credentialId}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Languages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Education */}
            <div>
              <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 print:text-teal-800 border-b border-slate-200 dark:border-slate-800 pb-1 mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-teal-600" />
                {lang === 'bn' ? 'শিক্ষাগত যোগ্যতা (Education)' : 'Education'}
              </h2>

              <div className="space-y-3 text-xs">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-slate-900 dark:text-white print:text-black">
                      {edu.degree[lang]}
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 print:text-slate-700">
                      {edu.institution[lang]}
                    </div>
                    <div className="text-[11px] text-teal-600 dark:text-teal-400 print:text-teal-800 font-medium">
                      {edu.period[lang]} • {edu.result[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages & Nationality */}
            <div>
              <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 print:text-teal-800 border-b border-slate-200 dark:border-slate-800 pb-1 mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-teal-600" />
                {lang === 'bn' ? 'ভাষাগত দক্ষতা (Languages)' : 'Languages & Communication'}
              </h2>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">বাংলা (Bengali)</span>
                  <span className="text-teal-600 dark:text-teal-400 font-medium">{lang === 'bn' ? 'মাতৃভাষা' : 'Native'}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">ইংরেজি (English)</span>
                  <span className="text-teal-600 dark:text-teal-400 font-medium">{lang === 'bn' ? 'প্রফেশনাল ফ্লুয়েন্ট' : 'Professional Working Proficiency'}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">হিন্দি (Hindi)</span>
                  <span className="text-teal-600 dark:text-teal-400 font-medium">{lang === 'bn' ? 'কথোপকথন ও বাচনিক দক্ষতা (Spoken)' : 'Spoken / Conversational'}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">আরবি (Arabic)</span>
                  <span className="text-teal-600 dark:text-teal-400 font-medium">{lang === 'bn' ? 'সৌদি আরবে দৈনন্দিন কর্মক্ষেত্র' : 'Workplace Conversation in KSA'}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Footer actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 print:hidden">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'bn' ? 'মুলাদী, বরিশাল • কিং খালিদ রোড, ইয়ানবু, কেএসএ' : 'Muladi, Barishal, BD • King Khalid Rd, Yanbu, KSA'}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/966540440531?text=${encodeURIComponent(
                lang === 'bn' ? 'হ্যালো কাউসার, আমি আপনার পোর্টফোলিও ও সিভি দেখেছি।' : 'Hello Kawsar, I saw your portfolio and CV.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <span>WhatsApp</span>
            </a>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'প্রিন্ট / সেভ করুন' : 'Print / Save PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-xl transition-colors"
            >
              {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
