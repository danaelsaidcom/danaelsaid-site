import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const stub = fileURLToPath(new URL('./src/fileRouterStub.tsx', import.meta.url));

export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: { alias: { '@instinct/files': stub } },
  build: { outDir: 'dist', assetsDir: 'assets', emptyOutDir: true },
});
