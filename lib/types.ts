export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  tags: string[];
  videoSrc?: string;
  gifSrc?: string;
  imageSrc?: string;
  liveUrl?: string;
  githubUrl?: string;
  icon: string; // emoji or icon name
}

export interface FeaturedFeature {
  title: string;
  description: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  period: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  category: 'mobile' | 'web' | 'qa' | 'devops' | 'ai' | 'management';
}

export interface NavLink {
  label: string;
  href: string;
}
