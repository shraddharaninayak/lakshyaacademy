import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'react-vendor';
          }
          if (id.includes('src/services/translations')) {
            return 'translations';
          }
          if (id.includes('src/data/seoConfig')) {
            return 'seo-config';
          }
        }
      }
    }
  }
});
