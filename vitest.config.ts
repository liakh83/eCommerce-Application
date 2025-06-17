import viteConfig from './vite.config';
import { defineConfig, mergeConfig } from 'vitest/config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      environment: 'happy-dom',
      include: ['**/*.spec.ts', '**/*.spec.tsx'],
      exclude: ['node_modules', 'dist'],
      setupFiles: './src/test/setup.ts',
    },
  }),
);
