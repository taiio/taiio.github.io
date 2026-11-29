import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// The portfolio is the "shell" app: always deployed at the domain root
//   https://username.github.io/
// The build pipeline (scripts/build-apps.mjs) passes VITE_BASE_PATH="/" like it does for every app.
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? "/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    open: false,
  },
});
