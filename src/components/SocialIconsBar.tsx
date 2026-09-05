import React from 'react';
import {
  Facebook,
  Linkedin,
  Github,
  Youtube,
  PhoneCall,
  Twitter,
  Instagram,
  Mail,
} from 'lucide-react';
import { SocialLinks } from '../types/portfolio';

interface SocialIconsBarProps {
  socialLinks: SocialLinks;
  className?: string;
  iconSize?: string;
}

export const SocialIconsBar: React.FC<SocialIconsBarProps> = ({
  socialLinks,
  className = '',
  iconSize = 'w-4 h-4',
}) => {
  // Define each item and filter out empty strings
  const items = [
    {
      key: 'facebook',
      url: socialLinks.facebook,
      label: 'Facebook',
      icon: Facebook,
      hoverClass: 'hover:text-blue-600 hover:border-blue-300 dark:hover:border-blue-700',
    },
    {
      key: 'linkedin',
      url: socialLinks.linkedin,
      label: 'LinkedIn',
      icon: Linkedin,
      hoverClass: 'hover:text-sky-600 hover:border-sky-300 dark:hover:border-sky-700',
    },
    {
      key: 'github',
      url: socialLinks.github,
      label: 'GitHub',
      icon: Github,
      hoverClass: 'hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-600',
    },
    {
      key: 'whatsapp',
      url: socialLinks.whatsapp,
      label: 'WhatsApp',
      icon: PhoneCall,
      hoverClass: 'hover:text-emerald-600 hover:border-emerald-300 dark:hover:border-emerald-700',
    },
    {
      key: 'youtube',
      url: socialLinks.youtube,
      label: 'YouTube',
      icon: Youtube,
      hoverClass: 'hover:text-red-600 hover:border-red-300 dark:hover:border-red-700',
    },
    {
      key: 'twitter',
      url: socialLinks.twitter,
      label: 'Twitter / X',
      icon: Twitter,
      hoverClass: 'hover:text-sky-500 hover:border-sky-300 dark:hover:border-sky-700',
    },
    {
      key: 'instagram',
      url: socialLinks.instagram,
      label: 'Instagram',
      icon: Instagram,
      hoverClass: 'hover:text-pink-600 hover:border-pink-300 dark:hover:border-pink-700',
    },
    {
      key: 'email',
      url: socialLinks.email ? `mailto:${socialLinks.email}` : '',
      label: 'Email',
      icon: Mail,
      hoverClass: 'hover:text-teal-600 hover:border-teal-300 dark:hover:border-teal-700',
    },
  ];

  // Only render if URL is defined and non-empty
  const activeItems = items.filter((item) => Boolean(item.url && item.url.trim().length > 0));

  if (activeItems.length === 0) {
    return null;
  }

  return (
    <div className={`flex items-center flex-wrap gap-2 ${className}`}>
      {activeItems.map((item) => {
        const IconComponent = item.icon;
        return (
          <a
            key={item.key}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className={`p-2 text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg transition-all duration-200 shadow-2xs hover:scale-110 active:scale-95 ${item.hoverClass}`}
          >
            <IconComponent className={iconSize} />
          </a>
        );
      })}
    </div>
  );
};
