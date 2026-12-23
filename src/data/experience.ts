import type { Education, Experience } from '../types/portfolio';

export const experiences: Experience[] = [
  {
    title: 'Digital Transformation Intern',
    company: 'National Bank of Egypt',
    period: 'Jul 2024 - Aug 2024',
    description: [
      'Worked with Azure DevOps and OBDX platforms, configuring CI/CD workflows and automating development pipelines.',
      'Designed and implemented an NBE Educational Platform prototype with department-specific training paths for applicants.',
      'Collaborated with cross-functional teams to align the platform with NBE digital transformation goals.',
    ],
    technologies: ['Azure DevOps', 'OBDX', 'CI/CD'],
  },
];

export const education: Education[] = [
  {
    degree: 'B.S. in Computer Science (Software Engineering)',
    school: 'Arab Academy for Science, Technology and Maritime Transport',
    period: 'Sep 2022 - Jun 2026',
    achievements: [],
  },
];
