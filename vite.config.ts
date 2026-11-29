import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { target: ['es2020', 'safari14', 'chrome87'] },
});

