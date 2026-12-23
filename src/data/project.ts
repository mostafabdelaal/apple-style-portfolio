import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 1,
    title: 'SERVIO: AI-Powered Home Maintenance & Finishing Platform',
    description:
      'Graduation project for a web and mobile platform connecting homeowners with verified technicians for maintenance, finishing, renovation, and repair services. Includes AI-assisted service matching, room analysis, cost estimation, and image-to-image finishing visualization.',
    tags: ['Flutter', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'MongoDB'],
    context: 'Graduation Project',
    period: 'Jan 2026 - Jun 2026',
  },
  {
    id: 2,
    title: 'ASL Sign Language Detection',
    description:
      'Built a CNN model to classify American Sign Language alphabet gestures from images. Evaluated performance with precision, recall, F1 score, and a confusion matrix; the resume reports 94% validation accuracy.',
    tags: ['Python', 'TensorFlow', 'Keras', 'NumPy'],
    context: 'Machine Learning Project',
    period: 'Sep 2024 - Dec 2024',
  },
  {
    id: 3,
    title: 'Fingerprint Attendance System',
    description:
      'Worked in a team of three to design a fingerprint-based attendance system. Led the user interface development and contributed to integrating the fingerprint-reading hardware. The resume estimates a 70% reduction in attendance marking time.',
    tags: ['Python', 'C'],
    context: 'Software Engineering Project',
    period: 'Apr 2024 - May 2024',
  },
  {
    id: 4,
    title: 'Gym Website',
    description:
      'Created a responsive website to help users find a suitable gym package, connected to a MySQL database.',
    tags: ['HTML', 'CSS', 'PHP', 'JavaScript', 'MySQL', 'phpMyAdmin'],
    context: 'Web Programming Project',
    period: 'Mar 2024 - May 2024',
  },
];
