import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mostafaabdelaal.me',
  // Matches vercel.json, so canonical links and the sitemap never redirect.
  trailingSlash: 'never',
  // Keep spaces between inline elements that sit on separate lines.
  compressHTML: true,
  integrations: [sitemap()],
  security: {
    // Astro adds a policy to each page that allows only the scripts and styles
    // it built. vercel.json holds the headers a page cannot set for itself.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      styleDirective: {
        // Style attributes carry the timing of each part of a drawing.
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
