import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, mode, isPreview }) => ({
  plugins: [react()],
  // GitHub project Pages (web-portfolio) is served from /web-portfolio/.
  // `npm run build:root` uses mode "root" (base "/") for the user site at ridhoauliama97.github.io.
  base: command === 'serve' && !isPreview ? '/' : mode === 'root' ? '/' : '/web-portfolio/',
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
}));
