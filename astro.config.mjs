import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kombo-lyon.fr',
  server: { port: 4326, host: true },
});
