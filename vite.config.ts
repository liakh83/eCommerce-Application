import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  base: '/',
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
      '@interfaces': path.resolve(__dirname, 'src/utils/interfaces'),
      '@redux': path.resolve(__dirname, 'src/redux'),
      '@layout': path.resolve(__dirname, 'src/layout'),
      '@CatalogCards': path.resolve(__dirname, 'src/components/CatalogComponent/CatalogCards'),
      '@schemes': path.resolve(__dirname, 'src/utils/schemes'),
      '@enums': path.resolve(__dirname, 'src/utils/enums'),
      '@PasswordInput': path.resolve(__dirname, 'src/components/InputComponents/PasswordInput'),
      '@TeamMemberCard': path.resolve(__dirname, 'src/components/TeamMemberCard'),
    },
  },
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
