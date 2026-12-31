import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  site: 'https://matthewrivera6594-coder.github.io',
  base: '/meek-labs',
  output: 'static',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] }
});
