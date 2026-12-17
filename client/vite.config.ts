import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Project site: https://MarkovaDA.github.io/IntellectualFriend/
  base: '/IntellectualFriend/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    // TalkingHead loads lipsync modules and its audio worklet via relative URLs,
    // which break if Vite pre-bundles the package into a single file.
    exclude: ['@met4citizen/talkinghead'],
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
