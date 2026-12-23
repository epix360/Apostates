import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base ensures assets resolve cleanly on both GitHub Pages (/Apostates/) and custom domains/local previews
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
