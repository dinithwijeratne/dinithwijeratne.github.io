// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://dinithwijeratne.github.io",
  // Project pages use image paths relative to their folder, so the slash matters.
  trailingSlash: "always",
  // Keep the space where a line break sits next to a link or code, as in plain HTML.
  compressHTML: true,
  redirects: {
    "/projects/CFD-intern/": "/projects/fluid-model/",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
