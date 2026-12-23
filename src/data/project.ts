import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 1,
    slug: 'servio',
    title: 'SERVIO: home maintenance and finishing platform',
    description:
      'I developed a mobile and web platform that connects homeowners with verified technicians, using Flutter, Node.js and MongoDB. Its AI features, built with Python and FastAPI, match requests to services, analyse rooms, estimate finishing costs and show how a finish could look.',
    summary: 'A platform that connects homeowners with verified technicians, with AI features for matching requests, analysing rooms and estimating finishing costs.',
    art: 'room',
    tags: ['Flutter', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'MongoDB'],
    context: 'Graduation project',
    period: 'January to June 2026',
    details: {
      problem:
        'Before maintenance or finishing work starts, homeowners need a technician they can trust, an idea of the cost and a picture of the result. SERVIO brings these together.',
      built: 'I developed a mobile and web platform that connects homeowners with verified technicians. Its AI features:',
      features: [
        'Match requests to services',
        'Analyse rooms',
        'Estimate finishing costs',
        'Show how a finish could look',
      ],
      stack: [
        { name: 'Flutter', job: 'The interface' },
        { name: 'Node.js and Express.js', job: 'The server' },
        { name: 'MongoDB', job: 'The database' },
        { name: 'Python and FastAPI', job: 'The AI features' },
      ],
    },
    featured: true,
  },
  {
    id: 2,
    slug: 'asl-detection',
    title: 'ASL sign language detection',
    description:
      'A neural network that recognises American Sign Language letters from images. It reached 94% validation accuracy, and I also evaluated it with precision, recall and F1 score.',
    summary: 'A neural network that recognises American Sign Language letters from images, with 94% validation accuracy.',
    art: 'sign',
    tags: ['Python', 'TensorFlow', 'Keras', 'NumPy'],
    context: 'Machine learning project',
    period: 'September to December 2024',
    details: {
      problem: 'Recognise which letter of American Sign Language a hand is making, from an image alone.',
      built: 'A neural network that takes an image of a hand sign and returns the letter it recognises.',
      stack: [
        { name: 'TensorFlow and Keras', job: 'The neural network' },
        { name: 'NumPy', job: 'Numerical data' },
        { name: 'Python', job: 'The programming language' },
      ],
      result: 'The network reached 94% validation accuracy. I also evaluated it with precision, recall and F1 score.',
    },
  },
  {
    id: 3,
    slug: 'fingerprint-attendance',
    title: 'Fingerprint attendance system',
    description:
      'A system that records attendance by fingerprint, designed in a team of three. I developed its interface and helped integrate the fingerprint reader.',
    summary: 'A system that records attendance by fingerprint, designed in a team of three using Python and C.',
    art: 'fingerprint',
    tags: ['Python', 'C'],
    context: 'Software engineering project',
    period: 'April to May 2024',
    details: {
      problem: 'Attendance has to be marked for each person, every time. This system records it from a fingerprint.',
      built: 'An attendance system that joins an interface with a fingerprint reader, using Python and C.',
      part: 'I worked in a team of three. I developed the interface and helped integrate the fingerprint reader.',
    },
  },
  {
    id: 4,
    slug: 'gym-website',
    title: 'Gym website',
    description:
      'A responsive website that helps people find a gym package that suits them. I connected it to a MySQL database with PHP.',
    summary: 'A responsive website that helps people find a gym package that suits them, connected to a MySQL database with PHP.',
    art: 'packages',
    tags: ['HTML', 'CSS', 'PHP', 'JavaScript', 'MySQL', 'phpMyAdmin'],
    context: 'Web programming project',
    period: 'March to May 2024',
    details: {
      problem: 'Gyms offer different packages, and visitors need to find the one that suits them.',
      built: 'A responsive website that helps people find a gym package that suits them. I connected it to its database with PHP.',
      stack: [
        { name: 'HTML, CSS and JavaScript', job: 'The pages' },
        { name: 'PHP', job: 'The link between the pages and the database' },
        { name: 'MySQL', job: 'The database' },
        { name: 'phpMyAdmin', job: 'Database management' },
      ],
    },
  },
];
