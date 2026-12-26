import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const pkg = JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

function makeBuildId() {
  const now = new Date();
  const stamp = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, '0'),
    String(now.getUTCDate()).padStart(2, '0'),
    '-',
    String(now.getUTCHours()).padStart(2, '0'),
    String(now.getUTCMinutes()).padStart(2, '0'),
    String(now.getUTCSeconds()).padStart(2, '0'),
  ].join('');
  const sha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 6) || process.env.VERCEL_DEPLOYMENT_ID?.slice(-6) || '';
  return sha ? `${stamp}-${sha}` : stamp;
}

const BUILD_ID = makeBuildId();
const BUILT_AT = new Date().toISOString();
const APP_VERSION = pkg.version || '1.0.0';

function stockSenseVersionPlugin() {
  return {
    name: 'stocksense-version-plugin',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      if (!fs.existsSync(distDir)) return;

      // 1. Write dist/version.json so live clients can detect new deploys immediately
      const versionPayload = {
        version: APP_VERSION,
        buildId: BUILD_ID,
        builtAt: BUILT_AT,
      };
      fs.writeFileSync(
        path.join(distDir, 'version.json'),
        JSON.stringify(versionPayload, null, 2)
      );

      // 2. Stamp dist/sw.js with the unique buildId so browsers always detect the new SW
      const swPath = path.join(distDir, 'sw.js');
      if (fs.existsSync(swPath)) {
        const swContent = fs.readFileSync(swPath, 'utf8');
        fs.writeFileSync(
          swPath,
          swContent.replaceAll('__STOCKSENSE_BUILD_ID__', BUILD_ID)
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), stockSenseVersionPlugin()],
  define: {
    __APP_VERSION__: JSON.stringify(APP_VERSION),
    __APP_BUILD_ID__: JSON.stringify(BUILD_ID),
    __APP_BUILT_AT__: JSON.stringify(BUILT_AT),
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
