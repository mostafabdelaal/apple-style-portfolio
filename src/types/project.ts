export interface Project {
  id: number;
  title: string;
  description: string;
  image?: string;
  tags: string[];
  context?: string;
  period?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}
