import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/assets': {
        target: 'https://aurax.dynamiclayers.net',
        changeOrigin: true,
        secure: true,
        bypass(req) {
          const urlPath = (req.url || '').split('?')[0];
          const localFile = path.join(process.cwd(), 'public', urlPath);
          if (fs.existsSync(localFile) && fs.statSync(localFile).isFile()) {
            return urlPath;
          }
          return undefined;
        },
      },
    },
  },
});
