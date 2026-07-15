import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // src/styles/global.css owns the @tailwind directives so its tokens and
  // component layers land in the right cascade order.
  integrations: [tailwind({ applyBaseStyles: false })],
});
