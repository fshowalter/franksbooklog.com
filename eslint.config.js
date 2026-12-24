import eslintConfigAstro from "@fshowalter/eslint-config-astro";
import eslintConfigReact from "@fshowalter/eslint-config-react";
import eslintConfigVitest from "@fshowalter/eslint-config-vitest";
import { defineConfig } from "eslint/config";

export default defineConfig(
  eslintConfigAstro({ tsconfigRootDir: import.meta.dirname }),
  eslintConfigReact(),
  eslintConfigVitest(),
);
