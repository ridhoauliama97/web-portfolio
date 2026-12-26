import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

// GitHub Pages has no SPA rewrite rules: serving index.html as 404.html lets the
// client-side router render deep links such as /work/nova on refresh.
const distIndex = resolve('dist/index.html');
const dist404 = resolve('dist/404.html');

if (!existsSync(distIndex)) {
  console.error('dist/index.html not found — run vite build first.');
  process.exit(1);
}

copyFileSync(distIndex, dist404);
console.log('Copied dist/index.html -> dist/404.html');
