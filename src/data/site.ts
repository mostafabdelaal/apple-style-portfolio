import type { SocialLink } from '../types/portfolio';

export const profile = {
  name: 'John Doe',
  role: 'Software Developer',
  tagline: 'Building elegant solutions for complex problems',
  avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&auto=format&fit=crop&q=80',
  location: 'San Francisco, CA',
  /** Label shown beside the clock. */
  timezone: 'PST',
  /** IANA zone the clock is actually computed in, so it stays correct for every visitor. */
  timeZone: 'America/Los_Angeles',
  available: true,
  availabilityLabel: 'Available for hire',
};

export const contact = {
  email: 'contact@example.com',
  phone: '+1 (234) 567-890',
  location: profile.location,
  officeDays: 'Monday - Friday',
  officeHours: '9:00 AM - 6:00 PM PST',
};

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
];

/** Upstream project this portfolio is based on. */
export const sourceRepoUrl = 'https://github.com/larry-xue/apple-style-portfolio';
