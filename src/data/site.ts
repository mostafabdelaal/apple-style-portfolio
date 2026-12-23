import type { SocialLink } from '../types/portfolio';

export const profile = {
  name: 'Mostafa Abdelaal',
  role: 'Software engineer for backend, cloud and AI applications',
  tagline:
    'I’m a software engineering graduate in Cairo. I build AI-assisted web and mobile apps, and I configured CI/CD workflows at the National Bank of Egypt.',
  location: 'Cairo, Egypt',
  timezone: 'Cairo',
  timeZone: 'Africa/Cairo',
};

export const contact = {
  email: 'mostafa69.abdelaal@gmail.com',
  phone: '+20 100 796 7467',
  location: profile.location,
};

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/mostafabdelaal', icon: 'github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mostafaabdelaal/', icon: 'linkedin' },
];
