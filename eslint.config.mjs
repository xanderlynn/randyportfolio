import tseslint from "typescript-eslint";
import astroPlugin from "eslint-plugin-astro";

export default tseslint.config(
  // TypeScript-aware rules for .ts and .tsx files
  ...tseslint.configs.recommended,
  // Astro flat config (includes processor + parser for .astro files)
  ...astroPlugin.configs["flat/recommended"],
  {
    ignores: ["dist/", "node_modules/", ".astro/"],
  }
);
