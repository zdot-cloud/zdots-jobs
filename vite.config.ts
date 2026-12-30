import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base ensures seamless hosting on GitHub Pages (both repo subpath and custom domain)
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
  },
});
