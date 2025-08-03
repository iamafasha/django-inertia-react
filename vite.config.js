import { defineConfig } from 'vite';
import { resolve, join } from 'path';
import react from '@vitejs/plugin-react';

export default defineConfig((mode) => {

  const INPUT_DIR = './src/';
  const OUTPUT_DIR = './dist';

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': resolve(INPUT_DIR),
      },
    },
    root: resolve(INPUT_DIR),
    base: '/static/',

    server: {
      port: 5173,
    },
    build: {
      manifest: true,
      emptyOutDir: true,
      outDir: resolve(OUTPUT_DIR),
      rollupOptions: {
        input: {
          home: join(INPUT_DIR, '/main.jsx'),
        },
      },
    },
  };
});