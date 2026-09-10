import { websiteData } from "@/website/config";
import type { APIRoute } from "astro";

export const GET: APIRoute = () => {
  const groupSitemaps = [
    {
      sitemapName: "electricians-sitemap",
    },
    {
      sitemapName: "locksmiths-sitemap",
    },
    {
      sitemapName: "plumbers-sitemap",
    },
  ];

  const robotsTxtContent = `
User-agent: *
Allow: /
Disallow: /cdn-cgi/
${groupSitemaps.map((sitemap) => `Sitemap: ${websiteData.url}/sitemaps/${sitemap.sitemapName}.xml`).join("\n")}
`.trim();

  return new Response(robotsTxtContent, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
