import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist'
  },
  server: {
    open: true,
    host: '0.0.0.0',
    port: 5173
  }
});
