import { defineConfig } from 'vite';

// VITE_BASE_PATH do scripts/build-apps.mjs đặt; chạy riêng thì dùng slug của app
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/bee-hunting/',
  build: { outDir: 'dist', emptyOutDir: true, target: 'es2022' },
});
