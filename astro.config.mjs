import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://fisher.pages.dev",
  trailingSlash: "ignore",
  vite: { plugins: [tailwindcss()] },
});
