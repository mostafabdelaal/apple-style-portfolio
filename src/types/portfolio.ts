export type SkillLevel = 'Expert' | 'Advanced' | 'Intermediate';

export interface Skill {
  /** Two-letter tile label, e.g. "TS" for TypeScript. */
  abbr: string;
  name: string;
  level: SkillLevel;
  /** Tile text colour — the language's signature hue. */
  tint: string;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  achievements: string[];
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

export interface Testimonial {
  content: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface Achievement {
  number: string;
  label: string;
  /** Icon key resolved by AchievementsWidget. */
  icon: 'rocket' | 'users' | 'star' | 'book';
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'github' | 'linkedin' | 'twitter';
}
