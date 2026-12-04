import { defineConfig } from 'astro/config';

// Alamat publik web, dipakai untuk URL gambar pratinjau link (harus absolut).
// Vercel mengisi VERCEL_PROJECT_PRODUCTION_URL otomatis; SITE_URL untuk domain/hosting lain.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:4321');

export default defineConfig({
  site,
  // CSS ditanam di HTML: satu request render-blocking berkurang.
  build: { inlineStylesheets: 'always' },
  // Toolbar dev mengunduh sekitar 1,5 MB skrip di mode dev.
  devToolbar: { enabled: false },
});
