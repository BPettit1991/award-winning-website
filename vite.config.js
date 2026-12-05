import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // gsap ships ESM files without "type": "module", so bundle it into the prerender build.
  ssr: { noExternal: ["gsap", "@gsap/react"] },
});
