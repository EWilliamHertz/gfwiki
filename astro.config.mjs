// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import remarkWikiLinks from './src/lib/remark-wiki-links.mjs';

export default defineConfig({
  site: 'https://wiki.glimmerfall.online',
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkWikiLinks],
    shikiConfig: {
      theme: 'css-variables',
    },
  },
});
