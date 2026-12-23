export interface ProjectDetails {
  problem: string;
  built: string;
  /** Features worth listing under what was built. */
  features?: string[];
  /** What Mostafa did, for team projects or work on one part. */
  part?: string;
  /** Each tool and its job in the project. */
  stack?: { name: string; job: string }[];
  result?: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  /** One sentence for search results and link previews. */
  summary: string;
  image?: string;
  /** Drawn illustration shown when there is no real image. */
  art?: 'room' | 'sign' | 'fingerprint' | 'packages';
  tags: string[];
  context?: string;
  period?: string;
  /** Sections of the project page. Leave out anything that is not confirmed. */
  details: ProjectDetails;
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}
