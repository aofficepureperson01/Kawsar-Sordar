import React from 'react';
import { X, ExternalLink, Award, Calendar, CheckCircle, ShieldCheck } from 'lucide-react';
import { Certificate, Language } from '../types/portfolio';
import { uiTranslations } from '../data/translations';

interface CertificateModalProps {
  certificate: Certificate | null;
  lang: Language;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  lang,
  onClose,
}) => {
  if (!certificate) return null;
  const t = uiTranslations[lang];

  return (
    <div
      id="certificate-preview-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white text-base">
              {t.certificates.modalTitle}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6">
          
          {/* Certificate Image View */}
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <img
              src={certificate.imageUrl}
              alt={certificate.title[lang]}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Certificate Information */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {certificate.title[lang]}
            </h3>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300 mb-4">
              <span className="flex items-center gap-1.5 font-semibold text-teal-600 dark:text-teal-400">
                <Award className="w-4 h-4" />
                {certificate.issuer[lang]}
              </span>
              <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <Calendar className="w-4 h-4" />
                {t.certificates.issuedDate} {certificate.issueDate[lang]}
              </span>
            </div>

            {/* Credential ID Card */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {t.certificates.credentialId}
                </div>
                <div className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200 select-all">
                  {certificate.credentialId}
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                <CheckCircle className="w-4 h-4" />
                <span>{lang === 'bn' ? 'যাচাইকৃত সনদ' : 'Verified Credential'}</span>
              </div>
            </div>

            {/* Associated Skills */}
            {certificate.skills?.length > 0 && (
              <div>
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  {lang === 'bn' ? 'অর্জিত স্কিলসমূহ:' : 'Associated Skills:'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {certificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/60"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors"
          >
            {t.certificates.closeBtn}
          </button>

          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-sm transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{t.certificates.verifyBtn}</span>
            </a>
          )}
        </div>

      </div>
    </div>
  );
};
