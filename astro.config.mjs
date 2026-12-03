import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const gallery = "https://gallery.studiosrabon.com/";
export default defineConfig({
  site: "https://studiosrabon.com",
  trailingSlash: "ignore",
  integrations: [sitemap({ filter: (p) => !p.includes("/stories") })],
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  // Old addresses keep working
  redirects: {
    "/store": "https://store.studiosrabon.com/",
    "/auctions": gallery,
    "/exhibitions": gallery,
    "/boards": "https://lab.studiosrabon.com/",
    "/announcements": "/news",
    "/policy": "/faq",
  },
  vite: { server: { fs: { allow: [".."] } } },
});
