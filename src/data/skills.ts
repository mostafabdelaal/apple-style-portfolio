import type { SkillGroup } from '../types/portfolio';

/** Skills shown in a project or job come first; `also` lists the rest. */
export const skillGroups: SkillGroup[] = [
  { name: 'Cloud and delivery', used: ['Azure DevOps', 'CI/CD'], also: ['AWS', 'Microsoft Azure'] },
  {
    name: 'Backend and data',
    used: ['Node.js', 'Express.js', 'FastAPI', 'MySQL', 'MongoDB', 'phpMyAdmin'],
    also: ['REST APIs', 'SQL', 'Oracle', '.NET'],
  },
  { name: 'AI', used: ['TensorFlow', 'Keras', 'NumPy'], also: [] },
  { name: 'Web and mobile', used: ['Flutter', 'HTML', 'CSS'], also: ['jQuery'] },
  { name: 'Languages', used: ['Python', 'JavaScript', 'PHP', 'C'], also: ['Java', 'C++', 'C#', 'R'] },
  { name: 'Tools', used: [], also: ['Git', 'GitHub', 'Visual Studio', 'Eclipse'] },
];
