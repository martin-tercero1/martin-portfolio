// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: "https://martin-tercero.com",
  integrations: [tailwind()],
  vite: {
    build: {
      assetsDir: '_astro'
    }
  }
});
