import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

/* `npm run build` writes one self-contained dist/index.html (for previews and embeds).
   `npm run build:web` keeps fonts and images as separate cacheable files (used for hosting). */
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'web' ? [] : [viteSingleFile()])],
  base: './',
}));
