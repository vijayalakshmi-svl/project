import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        // Fix a stable dev port to avoid clients connecting to the wrong port
        port: 3003,
        host: '0.0.0.0',
        // Explicit HMR settings so injected scripts and live preview connect correctly
        hmr: {
          protocol: 'ws',
          host: '127.0.0.1',
          port: 3003,
          clientPort: 3003
        }
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
