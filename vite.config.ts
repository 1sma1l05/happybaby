import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      app: '/src/app',
      modules: '/src/modules',
      shared: '/src/shared',
      pages: '/src/pages',
      components: '/src/components',
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "app/styles/forward.scss" as *;
        `,
      },
    },
  },
});
