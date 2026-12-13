import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    host: true,
    port: Number(process.env.PORT) || 3000,
    strictPort: false
  },
  preview: {
    host: true,
    port: Number(process.env.PORT) || 3000,
    strictPort: false
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
