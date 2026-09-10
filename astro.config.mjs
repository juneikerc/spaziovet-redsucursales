import { defineConfig } from "astro/config";
import qwikdev from "@qwikdev/astro";

import { websiteData } from "./src/website/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: websiteData.url,
  integrations: [
    qwikdev(),
    sitemap({
      filter: (page) =>
        page !== `${websiteData.url}/legal/aviso-legal/` &&
        page !== `${websiteData.url}/legal/politica-de-privacidad/` &&
        page !== `${websiteData.url}/legal/politica-de-cookies/` &&
        page !== `${websiteData.url}/contacto/` &&
        page !== `${websiteData.url}/map/` &&
        page !== `${websiteData.url}/sobre-nosotros/`,
    }),
  ],
});
