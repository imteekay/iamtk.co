import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vitest/config';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
  resolve: {
    alias: {
      Base: path.resolve(rootDir, 'Base'),
      Home: path.resolve(rootDir, 'Home'),
      src: path.resolve(rootDir, 'src'),
      data: path.resolve(rootDir, 'data'),
      pages: path.resolve(rootDir, 'pages'),
      styles: path.resolve(rootDir, 'styles'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    globals: false,
  },
});
