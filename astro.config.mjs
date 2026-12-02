import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { getRepositoryBase } from "./src/utils/repository-base.mjs";

const base = getRepositoryBase(process.env.GITHUB_REPOSITORY);

export default defineConfig({
  site: "https://jesus-vegmed.github.io",
  base,
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: false,
    },
  },
});
