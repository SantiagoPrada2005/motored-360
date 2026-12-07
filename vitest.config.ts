import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const raiz = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^@\/db\/client$/,
        replacement: `${raiz}tests/ayudas/cliente-prueba.ts`,
      },
      {
        find: /^@\//,
        replacement: `${raiz}src/`,
      },
    ],
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
