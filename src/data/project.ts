import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 1,
    slug: 'servio',
    title: 'SERVIO: home maintenance and finishing platform',
    description:
      'I developed a mobile and web platform that connects homeowners with verified technicians, using Flutter, Node.js and MongoDB. Its AI features, built with Python and FastAPI, match requests to services, analyse rooms, estimate finishing costs and show how a finish could look.',
    art: 'room',
    tags: ['Flutter', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'MongoDB'],
    context: 'Graduation project',
    period: 'January to June 2026',
    featured: true,
  },
  {
    id: 2,
    slug: 'asl-detection',
    title: 'ASL sign language detection',
    description:
      'A neural network that recognises American Sign Language letters from images. It reached 94% validation accuracy, and I also evaluated it with precision, recall and F1 score.',
    art: 'sign',
    tags: ['Python', 'TensorFlow', 'Keras', 'NumPy'],
    context: 'Machine learning project',
    period: 'September to December 2024',
  },
  {
    id: 3,
    slug: 'fingerprint-attendance',
    title: 'Fingerprint attendance system',
    description:
      'A system that records attendance by fingerprint, designed in a team of three. I developed its interface and helped integrate the fingerprint reader.',
    art: 'fingerprint',
    tags: ['Python', 'C'],
    context: 'Software engineering project',
    period: 'April to May 2024',
  },
  {
    id: 4,
    slug: 'gym-website',
    title: 'Gym website',
    description:
      'A responsive website that helps people find a gym package that suits them. I connected it to a MySQL database with PHP.',
    art: 'packages',
    tags: ['HTML', 'CSS', 'PHP', 'JavaScript', 'MySQL', 'phpMyAdmin'],
    context: 'Web programming project',
    period: 'March to May 2024',
  },
];
