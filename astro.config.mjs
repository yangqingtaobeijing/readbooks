import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://yangqingtaobeijing.github.io',
  base: '/readbooks',
  integrations: [tailwind()],
});
