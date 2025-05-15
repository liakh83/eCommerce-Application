import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@api': path.resolve(__dirname, 'src/api'),
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@hooks': path.resolve(__dirname, 'src/hooks'),
      '@utils': path.resolve(__dirname, 'src/utils'),
      '@pages': path.resolve(__dirname, 'src/pages'),
      '@UI': path.resolve(__dirname, 'src/UI'),
      '@interfaces': path.resolve(__dirname, 'src/interfaces'),
      '@services': path.resolve(__dirname, 'src/services'),
    },
  },
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  define: {
    'process.env.CTP_PROJECT_KEY': JSON.stringify(process.env.CTP_PROJECT_KEY),
    'process.env.CTP_CLIENT_SECRET': JSON.stringify(process.env.CTP_CLIENT_SECRET),
    'process.env.CTP_CLIENT_ID': JSON.stringify(process.env.CTP_CLIENT_ID),
    'process.env.CTP_AUTH_URL': JSON.stringify(process.env.CTP_AUTH_URL),
    'process.env.CTP_API_URL': JSON.stringify(process.env.CTP_API_URL),
    'process.env.CTP_SCOPES': JSON.stringify(process.env.CTP_SCOPES),
  },
});
