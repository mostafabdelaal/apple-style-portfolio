export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  image?: string;
  /** Drawn illustration shown when there is no real image. */
  art?: 'room' | 'sign' | 'fingerprint' | 'packages';
  tags: string[];
  context?: string;
  period?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}
