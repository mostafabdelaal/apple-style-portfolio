import type { Project } from '../types/project';
import { education } from './experience';
import { profile, socialLinks } from './site';

/** Structured data for search engines. It repeats only what the pages show. */
const site = 'https://mostafaabdelaal.me';
const person = { '@id': `${site}/#person` };

export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      url: site,
      name: profile.name,
      inLanguage: 'en',
      publisher: person,
    },
    {
      '@type': 'ProfilePage',
      '@id': `${site}/#page`,
      url: site,
      isPartOf: { '@id': `${site}/#website` },
      mainEntity: person,
    },
    {
      '@type': 'Person',
      ...person,
      name: profile.name,
      url: site,
      jobTitle: 'Software engineer',
      description: profile.tagline,
      address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
      alumniOf: education.map(({ school }) => ({ '@type': 'CollegeOrUniversity', name: school })),
      sameAs: socialLinks.map(({ url }) => url),
    },
  ],
};

export const projectSchema = (project: Project) => {
  const url = `${site}/projects/${project.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        url,
        name: project.title,
        description: project.summary,
        image: `${site}/og/${project.slug}.png`,
        keywords: project.tags.join(', '),
        [project.details.part ? 'contributor' : 'creator']: { '@type': 'Person', ...person, name: profile.name },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site}/projects` },
          { '@type': 'ListItem', position: 3, name: project.title.split(':')[0], item: url },
        ],
      },
    ],
  };
};
