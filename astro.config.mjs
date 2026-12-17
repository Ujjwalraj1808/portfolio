// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/data/profile.ts";

export default defineConfig({
  site: site.url,
  output: "static",
  trailingSlash: "never",
  // projects/x.html is served at /projects/x, with no redirect to a trailing slash.
  build: { format: "file" },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
