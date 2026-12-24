import frankAstro from "@fshowalter/eslint-config-astro";
import frankReact from "@fshowalter/eslint-config-react";
import { defineConfig } from "@fshowalter/eslint-config-typed";
import frankVitest from "@fshowalter/eslint-config-vitest";

export default defineConfig(
  frankAstro({ tsconfigRootDir: import.meta.dirname }),
  frankReact(),
  frankVitest(),
);
