// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://dinithwijeratne.github.io",
  // Project pages use image paths relative to their folder, so the slash matters.
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
});
