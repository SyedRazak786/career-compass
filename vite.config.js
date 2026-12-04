import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages project sites live under /<repo>/. Set GITHUB_PAGES=true for that build.
  base: process.env.GITHUB_PAGES ? '/career-compass/' : '/',
  server: {
    port: 5173,
    open: false,
  },
});
