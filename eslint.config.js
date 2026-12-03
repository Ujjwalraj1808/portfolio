import js from "@eslint/js";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";

export default [
  { ignores: ["dist/**", ".astro/**", "node_modules/**", ".lighthouseci/**", ".wrangler/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs["flat/recommended"],
  {
    files: ["scripts/**/*.mjs", "functions/**/*.ts"],
    languageOptions: { globals: { process: "readonly", console: "readonly", fetch: "readonly", Response: "readonly", URL: "readonly" } },
  },
  {
    files: ["functions/**/*.ts"],
    languageOptions: { globals: { PagesFunction: "readonly", KVNamespace: "readonly" } },
  },
];
