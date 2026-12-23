// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Cambiá `site` por el dominio real cuando se publique (se usa para URLs canónicas y sitemap).
export default defineConfig({
  site: 'https://tramasur.example.com',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
