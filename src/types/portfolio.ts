export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: 'Full-Stack' | 'Web Audio & 3D' | 'E-Commerce' | 'AI & EdTech' | 'Game Dev' | 'Consumer Tech' | 'Fintech';
  status: 'Completed' | 'In Active Development' | 'Released';
  technologies: string[];
  metrics?: { label: string; value: string }[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  accentColor?: string;
  iconName: string;
  // Dedicated Project Detail Page Fields
  problem?: string;
  goals?: string[];
  role?: string;
  keyContributions?: string[];
  developmentProcess?: string[];
  architectureSummary?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  skills: {
    name: string;
    level: 'Expert' | 'Advanced' | 'Intermediate';
    iconName?: string;
    highlight?: boolean;
    tag?: string;
  }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface DeveloperProfile {
  name: string;
  wordmark: string;
  role: string;
  headline: string;
  tagline: string;
  aboutText: string[];
  philosophy: string;
  availability: {
    status: 'available' | 'busy';
    text: string;
  };
  stats: {
    label: string;
    value: string;
    sublabel: string;
  }[];
  education: {
    degree: string;
    institution: string;
    period: string;
    details: string;
  }[];
  socials: {
    platform: string;
    url: string;
    handle: string;
    icon: string;
  }[];
}
