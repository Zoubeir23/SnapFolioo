import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['lucide-react', '@phosphor-icons/react'],
  },
  server: {
    fs: {
      strict: false,
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Séparer les vendors pour optimiser le cache
          'react-vendor': ['react', 'react-dom'],
          'supabase-vendor': ['@supabase/supabase-js'],
          'icons': ['lucide-react', '@phosphor-icons/react'],
        },
      },
    },
    // Optimisation de la taille du bundle avec esbuild (plus rapide que terser)
    chunkSizeWarningLimit: 1000,
    minify: 'esbuild',
    target: 'es2015',
  },
  esbuild: {
    drop: ['console', 'debugger'], // Retirer console.log et debugger en production
  },
});
