// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://gabrielpartogi.github.io',
  base: '/portfolio/',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  }
});
