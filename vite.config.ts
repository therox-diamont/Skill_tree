import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base './' ensures assets resolve cleanly on GitHub Pages, PWA installs, and Tauri v2 bundles.
export default defineConfig({
  base: './',
  plugins: [react()],
  clearScreen: false,
  server: {
    port: 5173,
    strictPort: true,
  },
});
