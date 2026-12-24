import { defineConfig } from "@fshowalter/eslint-config";
import frankAstroAndTailwind from "@fshowalter/eslint-config-astro-and-tailwind";
import frankReact from "@fshowalter/eslint-config-react";
import frankVitest from "@fshowalter/eslint-config-vitest";

export default defineConfig(
  frankAstroAndTailwind({ tsconfigRootDir: import.meta.dirname }),
  frankReact(),
  frankVitest(),
);
