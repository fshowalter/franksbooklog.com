import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import pagefind from "@fshowalter/astro-pagefind";
import tailwindcss from "@tailwindcss/vite";
import compressor from "astro-compressor";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  build: {
    inlineStylesheets: "always",
  },
  devToolbar: {
    enabled: false,
  },
  image: {
    service: {
      config: {
        kernel: "mks2021",
      },
      entrypoint: "astro/assets/services/sharp",
    },
  },
  integrations: [
    react({ compiler: true }),
    sitemap({
      filter: (page) => page !== "https://www.franksbooklog.com/gone/",
    }),
    pagefind(),
    compressor(),
  ],
  site: "https://www.franksbooklog.com",
  trailingSlash: "always",
  vite: {
    optimizeDeps: {
      exclude: ["fsevents"],
    },
    plugins: [tailwindcss()],
  },
});
