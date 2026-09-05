import React, { useState } from 'react';
import { Award, Calendar, Eye, ExternalLink, ShieldCheck } from 'lucide-react';
import { Certificate, Language } from '../types/portfolio';
import { uiTranslations } from '../data/translations';
import { CertificateModal } from './CertificateModal';

interface CertificatesProps {
  lang: Language;
  certificates: Certificate[];
}

export const Certificates: React.FC<CertificatesProps> = ({ lang, certificates }) => {
  const t = uiTranslations[lang];
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-semibold tracking-wide uppercase mb-3 border border-teal-200/60 dark:border-teal-800/60">
            {t.certificates.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            {t.certificates.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {t.certificates.subtitle}
          </p>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:border-teal-500/50 dark:hover:border-teal-500/50 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Thumbnail with overlay preview */}
              <div
                className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-900 cursor-pointer"
                onClick={() => setSelectedCert(cert)}
              >
                <img
                  src={cert.imageUrl}
                  alt={cert.title[lang]}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay hover prompt */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-xs font-bold text-slate-900 dark:text-white shadow-lg">
                    <Eye className="w-4 h-4 text-teal-500" />
                    {t.certificates.previewBtn}
                  </span>
                </div>

                {/* Issuer pill */}
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900/80 backdrop-blur-md text-white">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                  <span>{cert.issuer[lang]}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      {cert.issueDate[lang]}
                    </span>
                    <span className="font-mono text-slate-600 dark:text-slate-300">
                      ID: {cert.credentialId}
                    </span>
                  </div>

                  <h3
                    onClick={() => setSelectedCert(cert)}
                    className="text-base font-bold text-slate-900 dark:text-white mb-3 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors cursor-pointer line-clamp-2"
                  >
                    {cert.title[lang]}
                  </h3>

                  {/* Skills tags */}
                  {cert.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {cert.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                      {cert.skills.length > 3 && (
                        <span className="px-1.5 py-0.5 text-[11px] font-medium text-slate-400">
                          +{cert.skills.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{t.certificates.previewBtn}</span>
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
                    >
                      <span>{t.certificates.verifyBtn}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal Popup */}
      <CertificateModal
        certificate={selectedCert}
        lang={lang}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};
