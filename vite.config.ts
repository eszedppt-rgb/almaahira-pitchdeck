import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Hasil build masuk ke docs/, yang dibaca GitHub Pages.
export default defineConfig({
  base: '/almaahira-pitchdeck/',
  build: { outDir: 'docs', emptyOutDir: true },
  plugins: [react()],
});
