import { defineConfig } from 'astro/config';

export default defineConfig({
  // CSS ditanam di HTML: satu request render-blocking berkurang.
  build: { inlineStylesheets: 'always' },
  // Toolbar dev mengunduh sekitar 1,5 MB skrip di mode dev.
  devToolbar: { enabled: false },
});
