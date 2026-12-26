import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [
        react(),
        {
          name: 'usa-state-routes-dev',
          configureServer(server) {
            server.middlewares.use((req, _res, next) => {
              if (req.url && /^\/usa\/[^/.?]+\/?(\?.*)?$/.test(req.url)) {
                const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
                req.url = `/usa/index.html${query}`;
              }
              next();
            });
          },
        },
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.html'),
            usa: path.resolve(__dirname, 'usa/index.html'),
          }
        }
      }
    };
});
