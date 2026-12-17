import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
const serviceWorker = readFileSync(new URL('./src/sw.template.js', import.meta.url), 'utf8');

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'trip-offline-precache',
      generateBundle(_options, bundle) {
        const assets = Object.keys(bundle).filter(name => !name.endsWith('.map'));
        const files = [...new Set(['/', '/index.html', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png', ...assets.map(name => `/${name}`)])];
        const version = Array.from(assets.join('|')).reduce((hash, character) => ((hash * 31) + character.charCodeAt(0)) >>> 0, 0).toString(36);
        this.emitFile({
          type: 'asset', fileName: 'sw.js',
          source: serviceWorker.replace('__CACHE_VERSION__', version).replace('/* PRECACHE_FILES */ []', JSON.stringify(files)),
        });
      },
    },
  ],
});
