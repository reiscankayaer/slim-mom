import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { defineConfig } from 'vitest/config';

// TODO L9: set base to '/slim-mom/' for GitHub Pages
export default defineConfig({
  plugins: [react(), svgr()],
  // The server only accepts requests from this address, see CLIENT_URL in server/.env.
  server: { port: 3000, strictPort: true },
  test: {
    environment: 'jsdom',
    globals: true,
    restoreMocks: true,
    setupFiles: './src/setup-tests.js',
  },
});
