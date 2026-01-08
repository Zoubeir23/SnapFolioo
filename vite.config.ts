import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react({
      jsxRuntime: 'classic',
    }),
  ],
  resolve: {
    alias: {
      react: path.resolve(__dirname, './node_modules/react'),
      'react-dom': path.resolve(__dirname, './node_modules/react-dom'),
    },
  },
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
        manualChunks: (id) => {
          // Séparer les vendors pour optimiser le cache
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'react-vendor';
            }
            if (id.includes('@supabase')) {
              return 'supabase-vendor';
            }
            if (id.includes('lucide-react') || id.includes('@phosphor-icons')) {
              return 'icons';
            }
            // Autres vendors
            return 'vendor';
          }
        },
        // Optimisation des noms de chunks pour le cache
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
    // Optimisation de la taille du bundle avec esbuild (plus rapide que terser)
    chunkSizeWarningLimit: 1000,
    minify: 'esbuild',
    target: 'es2015',
    // Activer la compression
    cssCodeSplit: true,
    sourcemap: false, // Désactiver en production pour réduire la taille
    // Tree shaking agressif
    treeshake: {
      moduleSideEffects: false,
    },
  },
  esbuild: {
    jsx: 'transform',
    jsxDev: mode !== 'production',
    jsxFactory: 'React.createElement',
    jsxFragment: 'React.Fragment',
    drop: mode === 'production' ? ['console', 'debugger'] : [],
    legalComments: 'none',
  },
}));
