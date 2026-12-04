import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { SITE_BASE_PATH } from './src/sitePath.mts';

export default defineConfig({
  base: SITE_BASE_PATH,
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    environmentOptions: {
      jsdom: {
        url: `http://localhost${SITE_BASE_PATH}`,
      },
    },
  },
});
