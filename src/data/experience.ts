import type { Education, Experience } from '../types/portfolio';

export const experiences: Experience[] = [
  {
    title: 'Senior Software Engineer',
    company: 'Tech Solutions Inc.',
    period: '2021 - Present',
    description: [
      'Led development of cloud-native applications using microservices architecture',
      'Mentored junior developers and conducted code reviews',
      'Improved system performance by 40% through optimization',
    ],
    technologies: ['React', 'Node.js', 'AWS', 'Docker'],
  },
  {
    title: 'Software Developer',
    company: 'Digital Innovations',
    period: '2019 - 2021',
    description: [
      'Developed full-stack web applications for enterprise clients',
      'Implemented CI/CD pipelines reducing deployment time by 60%',
    ],
    technologies: ['Vue.js', 'Python', 'PostgreSQL'],
  },
];

export const education: Education[] = [
  {
    degree: 'Master of Science in Computer Science',
    school: 'Tech University',
    period: '2017 - 2019',
    achievements: [
      'Specialized in Machine Learning and AI',
      'Published research paper on Neural Networks',
      'GPA: 3.9/4.0',
    ],
  },
  {
    degree: 'Bachelor of Science in Software Engineering',
    school: 'State University',
    period: '2013 - 2017',
    achievements: [
      "Dean's List all semesters",
      'Led Programming Club',
      'Completed honors thesis on distributed systems',
    ],
  },
];
