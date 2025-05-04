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
