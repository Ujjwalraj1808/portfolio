// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/data/profile.ts";

export default defineConfig({
  site: site.url,
  output: "static",
  trailingSlash: "never",
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
