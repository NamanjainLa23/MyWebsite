import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Change this to your real address (yourname.pages.dev or a custom domain).
  site: 'https://namanjain363.pages.dev',
  integrations: [mdx(), sitemap()],
});
