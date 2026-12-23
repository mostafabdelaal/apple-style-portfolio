import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Keep spaces between inline elements that sit on separate lines.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
