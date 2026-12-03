import { defineConfig } from "astro/config";

export default defineConfig({
  redirects: { "/2022/my-first-mdx-post": "/" },
  site: "https://oliverjash.me",
});
