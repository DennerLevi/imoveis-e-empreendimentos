import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://imoveis-demo.vercel.app',
  output: 'static',
  server: { port: 4325 },
});