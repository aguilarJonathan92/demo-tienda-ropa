// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Dominio publicado (se usa para URLs canónicas, Open Graph, datos estructurados y sitemap).
// Si cambia, actualizá también la línea `Sitemap:` de public/robots.txt.
export default defineConfig({
  site: 'https://demo-tienda-ropa.netlify.app',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
