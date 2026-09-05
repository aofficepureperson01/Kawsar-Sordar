export type Language = 'bn' | 'en';

export interface SocialLinks {
  facebook?: string;
  linkedin?: string;
  github?: string;
  youtube?: string;
  whatsapp?: string;
  twitter?: string;
  instagram?: string;
  email?: string;
}

export interface PersonalInfo {
  name: {
    bn: string;
    en: string;
  };
  title: {
    bn: string;
    en: string;
  };
  tagline: {
    bn: string;
    en: string;
  };
  welcomeMessage?: {
    line1: {
      bn: string;
      en: string;
    };
    line2: {
      bn: string;
      en: string;
    };
  };
  location: {
    bn: string;
    en: string;
  };
  permanentLocation?: {
    bn: string;
    en: string;
  };
  email: string;
  phone: string;
  avatarUrl: string;
  resumeUrl: string;
  yearsOfExperience: string;
  projectsCompleted: string;
  satisfiedClients: string;
  availableForHire: boolean;
  aboutBio: {
    bn: string[];
    en: string[];
  };
  careerGoals: {
    bn: string;
    en: string;
  };
  interests: {
    bn: string[];
    en: string[];
  };
  spokenLanguages?: {
    name: {
      bn: string;
      en: string;
    };
    level: {
      bn: string;
      en: string;
    };
  }[];
}

export interface Experience {
  id: string;
  company: string;
  role: {
    bn: string;
    en: string;
  };
  period: {
    bn: string;
    en: string;
  };
  location: {
    bn: string;
    en: string;
  };
  description: {
    bn: string;
    en: string;
  };
  responsibilities: {
    bn: string[];
    en: string[];
  };
  technologies: string[];
}

export interface Education {
  id: string;
  institution: {
    bn: string;
    en: string;
  };
  degree: {
    bn: string;
    en: string;
  };
  department: {
    bn: string;
    en: string;
  };
  period: {
    bn: string;
    en: string;
  };
  result: {
    bn: string;
    en: string;
  };
  details: {
    bn: string;
    en: string;
  };
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  iconName?: string;
}

export interface SkillCategory {
  id: string;
  title: {
    bn: string;
    en: string;
  };
  items: SkillItem[];
}

export interface Project {
  id: string;
  title: {
    bn: string;
    en: string;
  };
  description: {
    bn: string;
    en: string;
  };
  category: 'all' | 'frontend' | 'fullstack' | 'mobile' | 'tools';
  technologies: string[];
  thumbnail: string;
  liveDemoUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export interface Certificate {
  id: string;
  title: {
    bn: string;
    en: string;
  };
  issuer: {
    bn: string;
    en: string;
  };
  issueDate: {
    bn: string;
    en: string;
  };
  credentialId: string;
  verifyUrl: string;
  imageUrl: string;
  skills: string[];
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  socialLinks: SocialLinks;
  experiences: Experience[];
  education: Education[];
  skills: SkillCategory[];
  projects: Project[];
  certificates: Certificate[];
}
