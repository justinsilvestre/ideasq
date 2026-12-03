import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // A relative base lets the site work from any GitHub Pages subpath.
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: ["index.html", "neighbourhood-slice.html"],
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
