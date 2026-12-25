import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import localCms from './scripts/local-cms.mjs';

// The site is built to static files (see scripts/prerender.mjs), so no server is needed in production.
// Set VITE_SITE_URL (see .env.example) before building so canonical URLs and the sitemap use your domain.
export default defineConfig({
  plugins: [react(), localCms()], // localCms: the content editor at /HV, dev server only
  // Local dev: send /api/* to the AI agent (see agent/README.md) so the chat works without CORS setup.
  server: { proxy: { '/api': process.env.AGENT_URL || 'http://127.0.0.1:8010' } },
});
