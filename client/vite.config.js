import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages serves the site from https://<user>.github.io/slim-mom/.
  base: command === 'build' || isPreview ? '/slim-mom/' : '/',
  plugins: [react(), svgr()],
  // The server only accepts requests from this address, see CLIENT_URL in server/.env.
  server: { port: 3000, strictPort: true },
  test: {
    environment: 'jsdom',
    globals: true,
    // Bundles the calendar library once. Loading its many files makes the page tests time out.
    deps: { optimizer: { client: { enabled: true, include: ['react-datepicker'] } } },
    restoreMocks: true,
    setupFiles: './src/setup-tests.js',
  },
}));
