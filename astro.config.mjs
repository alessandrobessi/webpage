import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://alessandrobessi.com',
  integrations: [sitemap()],
});
