import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // index.html is the home page. page.html is the template every other page is stamped from
  // (scripts/prerender.mjs); it is not a page in its own right and is removed after the build.
  build: {
    rollupOptions: {
      input: { index: resolve(import.meta.dirname, "index.html"), page: resolve(import.meta.dirname, "page.html") },
    },
  },
  // gsap ships ESM files without "type": "module", so bundle it into the prerender build.
  ssr: { noExternal: ["gsap", "@gsap/react"] },
});
