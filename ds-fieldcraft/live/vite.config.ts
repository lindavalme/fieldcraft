import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/* Bundles the live component demos into one script that build.py inlines. */
export default defineConfig({
  plugins: [react(), {
    /* Drop fonts and images from the app CSS before it is bundled: the site already has the fonts and these controls need no textures. */
    name: 'slim-app-css', enforce: 'post',
    transform(code, id) {
      if (!id.includes('index.css') || !id.includes('inline')) return null;
      return code.replace(/@font-face\{[^}]*?\}/g, '').replace(/url\(data:[^)]*\)/g, 'url(data:,)');
    },
  }],
  root: __dirname,
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: 'dist', emptyOutDir: true, assetsInlineLimit: 0, minify: true,
    lib: { entry: 'entry.tsx', formats: ['iife'], name: 'FieldcraftLive', fileName: () => 'live.js' },
  },
});
