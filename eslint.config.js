import { defineConfig } from "eslint-config-frank";
import frankAstroAndTailwind from "eslint-config-frank-astro-and-tailwind";
import frankReact from "eslint-config-frank-react";
import frankVitest from "eslint-config-frank-vitest";

export default defineConfig(
  frankAstroAndTailwind({ tsconfigRootDir: import.meta.dirname }),
  frankReact(),
  frankVitest(),
);
