import type { SocialLink } from '../types/portfolio';

export const profile = {
  name: 'Mostafa Abdelaal',
  role: 'Software Engineering Graduate',
  tagline: 'Experienced in cloud platforms, automation, and AI-powered application development.',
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
