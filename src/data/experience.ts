import type { Education, Experience } from '../types/portfolio';

export const experiences: Experience[] = [
  {
    title: 'Digital transformation intern',
    company: 'National Bank of Egypt',
    period: 'July to August 2024',
    description: [
      'Configured CI/CD workflows and automated development pipelines, working with Azure DevOps and OBDX, Oracle’s digital banking platform.',
      'Planned and developed a prototype educational platform for the bank, with training paths for each department.',
      'Worked with teams across the bank, using Agile methods.',
    ],
    technologies: ['Azure DevOps', 'OBDX', 'CI/CD'],
  },
];

export const education: Education[] = [
  {
    degree: 'BSc in Computer Science (Software Engineering)',
    school: 'Arab Academy for Science, Technology and Maritime Transport',
    period: 'September 2022 to June 2026',
    achievements: [],
  },
];
