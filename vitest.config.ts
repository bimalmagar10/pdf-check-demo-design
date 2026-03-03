import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { defineConfig } from 'vitest/config';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const resolve = (filePath: string) => path.resolve(__dirname, filePath);

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.unit.{test,spec}.?(c|m)[jt]s?(x)'],
    setupFiles: [resolve('src/tests/setup.base.ts')],
  },
  resolve: {
    alias: {
      '@': resolve('./src'),
    },
  },
});
