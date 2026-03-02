// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.nscfo.com',
  output: 'static',
  build: {
    format: 'directory',
  },
  trailingSlash: 'never',
});
