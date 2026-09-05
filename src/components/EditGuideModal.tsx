import React, { useState } from 'react';
import { X, BookOpen, Code, Share2, Award, Briefcase, FileText, Send, Rocket, Check, Copy } from 'lucide-react';
import { Language } from '../types/portfolio';
import { uiTranslations } from '../data/translations';

interface EditGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const EditGuideModal: React.FC<EditGuideModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  if (!isOpen) return null;
  const t = uiTranslations[lang];
  const [activeTab, setActiveTab] = useState<'basics' | 'social' | 'experience' | 'certificates' | 'deploy'>('basics');
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  const handleCopy = (snippet: string, id: string) => {
    navigator.clipboard.writeText(snippet);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  return (
    <div
      id="edit-guide-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.guide.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.guide.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center gap-1.5 px-6 pt-3 pb-2 border-b border-slate-100 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-900/50 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('basics')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'basics'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.guide.tabBasics}</span>
          </button>

          <button
            onClick={() => setActiveTab('social')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'social'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{t.guide.tabSocial}</span>
          </button>

          <button
            onClick={() => setActiveTab('experience')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'experience'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>{t.guide.tabExperience}</span>
          </button>

          <button
            onClick={() => setActiveTab('certificates')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'certificates'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>{t.guide.tabCertificates}</span>
          </button>

          <button
            onClick={() => setActiveTab('deploy')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'deploy'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>{t.guide.tabDeploy}</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          
          {/* BASICS TAB */}
          {activeTab === 'basics' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 text-xs">
                <span className="font-bold text-teal-800 dark:text-teal-300">ডাটা ফাইলের অবস্থান:</span>{' '}
                <code className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 font-mono">
                  src/data/portfolioData.ts
                </code>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                  ১. নাম ও পদবি পরিবর্তন করবেন কীভাবে?
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                  <code className="font-mono">personalInfo</code> অবজেক্টে বাংলা ও ইংরেজি দুই ভাষাতেই আপনার নাম ও পদবি লিখে দিন:
                </p>
                <div className="relative">
                  <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto">
{`personalInfo: {
  name: {
    bn: 'কাউসার',
    en: 'Kawsar',
  },
  title: {
    bn: 'ফুল-স্ট্যাক সফটওয়্যার ডেভেলপার',
    en: 'Full-Stack Software Developer',
  },
  email: 'আপনার-ইমেইল@gmail.com',
  phone: '+880 1700-000000',
  location: {
    bn: 'ঢাকা, বাংলাদেশ',
    en: 'Dhaka, Bangladesh',
  },
}`}
                  </pre>
                  <button
                    onClick={() => handleCopy(`personalInfo: { name: { bn: 'কাউসার', en: 'Kawsar' } }`, 'basics')}
                    className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                  >
                    {copiedSnippet === 'basics' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                  ২. ক্লায়েন্ট ওয়েলকামিং প্রম্পট (২ লাইন) পরিবর্তন:
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                  হেডার পেজে ক্লায়েন্টদের জন্য দেখানো ২ লাইনের শুভেচ্ছা বার্তাটি পরিবর্তন করতে <code className="font-mono">welcomeMessage</code> এ <code className="font-mono">line1</code> ও <code className="font-mono">line2</code> এ আপনার পছন্দের বাক্য লিখুন:
                </p>
                <pre className="p-3 rounded-xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto">
{`welcomeMessage: {
  line1: {
    bn: '👋 হাই, হ্যালো এবং সুস্বাগতম! আমার প্রোফাইলে আপনাকে পেয়ে আমি আনন্দিত।',
    en: "👋 Hi, Hello & Warm Welcome! Delighted to have you here.",
  },
  line2: {
    bn: '✨ আপনার প্রজেক্টের স্বপ্ন বাস্তবায়নে আমি সর্বদা প্রস্তুত—চলুন কাজ শুরু করি!',
    en: "✨ Ready to turn your vision into reality—let's build together!",
  },
}`}
                </pre>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                  ৩. প্রোফাইল ছবি ও সিভি (CV) পরিবর্তন:
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                  • <strong>প্রোফাইল ছবি:</strong> আপনার ছবি <code className="font-mono">public/</code> ফোল্ডারে <code className="font-mono">avatar.jpg</code> নামে রেখে <code className="font-mono">avatarUrl: '/avatar.jpg'</code> দিন, অথবা Imgur/Drive/Cloudinary এর ডিরেক্ট ইমেজ লিঙ্ক দিন।<br/>
                  • <strong>সিভি ডাউনলোড:</strong> আপনার সিভি গুগল ড্রাইভ বা ক্লাউডে আপলোড করে লিঙ্কটি <code className="font-mono">resumeUrl: 'https://drive.google.com/...'</code> এ বসিয়ে দিন।
                </p>
              </div>
            </div>
          )}

          {/* SOCIAL TAB */}
          {activeTab === 'social' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                Facebook ও LinkedIn লিঙ্ক যোগ করার নিয়ম:
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <code className="font-mono">socialLinks</code> এ আপনার প্রোফাইল লিঙ্কগুলো পেস্ট করুন। কোনো লিঙ্ক না থাকলে ফাঁকা স্ট্রিং <code className="font-mono">""</code> রাখুন—তাহলে স্বয়ংক্রিয়ভাবে সেই আইকনটি ওয়েবসাইটে লুকানো থাকবে!
              </p>

              <div className="relative">
                <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto">
{`socialLinks: {
  facebook: 'https://facebook.com/আপনার-প্রোফাইল',
  linkedin: 'https://linkedin.com/in/আপনার-প্রোফাইল',
  github: 'https://github.com/আপনার-ইউজারনেম',
  whatsapp: 'https://wa.me/8801700000000',
  youtube: '', // ফাঁকা রাখলে আইকন দেখাবে না
  twitter: 'https://twitter.com/আপনার-হ্যান্ডেল',
}`}
                </pre>
                <button
                  onClick={() => handleCopy(`socialLinks: { facebook: 'https://facebook.com/...', linkedin: 'https://linkedin.com/in/...' }`, 'social')}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                >
                  {copiedSnippet === 'social' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {/* EXPERIENCE & EDUCATION TAB */}
          {activeTab === 'experience' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                নতুন কাজের অভিজ্ঞতা (Experience) যোগ করার নিয়ম:
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <code className="font-mono">experiences</code> অ্যারের মধ্যে নিচের মতো একটি নতুন অবজেক্ট যোগ করুন:
              </p>

              <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto">
{`{
  id: 'exp-3',
  company: 'আপনার নতুন কোম্পানির নাম',
  role: {
    bn: 'সফটওয়্যার ইঞ্জিনিয়ার',
    en: 'Software Engineer',
  },
  period: {
    bn: '২০২৪ - বর্তমান',
    en: '2024 - Present',
  },
  location: {
    bn: 'ঢাকা, বাংলাদেশ',
    en: 'Dhaka, Bangladesh',
  },
  description: {
    bn: 'কাজের সংক্ষিপ্ত বিবরণ...',
    en: 'Brief summary of the role...',
  },
  responsibilities: {
    bn: ['মূল দায়িত্ব ১', 'মূল দায়িত্ব ২'],
    en: ['Key accomplishment 1', 'Key accomplishment 2'],
  },
  technologies: ['React', 'TypeScript', 'Node.js'],
}`}
              </pre>
            </div>
          )}

          {/* CERTIFICATES TAB */}
          {activeTab === 'certificates' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                সার্টিফিকেট ছবি/পিডিএফ ও ভেরিফিকেশন লিঙ্ক যোগ:
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <code className="font-mono">certificates</code> অ্যারেতে প্রতিটি সার্টিফিকেটের জন্য টাইটেল, ইস্যুকারী প্রতিষ্ঠান, ক্রেডেনশিয়াল আইডি ও ভেরিফাই লিংক দিন। ভিজিটররা ক্লিক করলে প্রিভিউ দেখতে পারবেন।
              </p>

              <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto">
{`{
  id: 'cert-new',
  title: {
    bn: 'প্রফেশনাল ওয়েব ডেভেলপমেন্ট সনদপত্র',
    en: 'Professional Web Development Credential',
  },
  issuer: {
    bn: 'মেটা / গুগল / কোর্সসেরা',
    en: 'Meta / Google / Coursera',
  },
  issueDate: {
    bn: '২০২৩',
    en: '2023',
  },
  credentialId: 'CERT-ID-123456',
  verifyUrl: 'https://coursera.org/verify/YOUR-ID',
  imageUrl: 'https://images.unsplash.com/... বা /cert-1.jpg',
  skills: ['React', 'TypeScript', 'Full-Stack'],
}`}
              </pre>
            </div>
          )}

          {/* DEPLOY TAB */}
          {activeTab === 'deploy' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                কীভাবে ওয়েবসাইট চালাবেন ও ডিপ্লয় করবেন?
              </h4>
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">১. লোকাল মেশিনে রান করা:</div>
                  <pre className="bg-slate-900 text-slate-200 p-2.5 rounded-lg font-mono">
npm install
npm run dev
                  </pre>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">২. ফ্রি হোস্টিংয়ে ডিপ্লয় (Vercel / Netlify / GitHub Pages):</div>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">
                    আপনার কোডটি GitHub-এ পুশ করে <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-teal-600 underline font-semibold">Vercel.com</a> অথবা <a href="https://netlify.com" target="_blank" rel="noopener noreferrer" className="text-teal-600 underline font-semibold">Netlify.com</a> এ কানেক্ট করলে এক ক্লিকেই সম্পূর্ণ ফ্রি ডোমেইনে ওয়েবসাইট লাইভ হয়ে যাবে!
                  </p>
                  <pre className="bg-slate-900 text-slate-200 p-2.5 rounded-lg font-mono">
npm run build
                  </pre>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-sm transition-colors"
          >
            {t.guide.closeBtn}
          </button>
        </div>

      </div>
    </div>
  );
};
