import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { PagesEnum } from "@/types";
import { websiteData } from "@/website/config";

export const GET: APIRoute = async ({ props }) => {
  const citiesCollection = props.citiesCollection;

  const citiesPages = await getCollection(citiesCollection as PagesEnum);

  const urls = citiesPages
    .map((page) => {
      return `
      <url>
        <loc>${websiteData.url}${page.data.url}</loc>
      </url>
    `;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${urls}
    </urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
};

export function getStaticPaths() {
  const groupElems = [
    {
      sitemapName: "electricians-sitemap",
      collection: PagesEnum.Electricians,
    },
    {
      sitemapName: "locksmiths-sitemap",
      collection: PagesEnum.Locksmiths,
    },
    {
      sitemapName: "plumbers-sitemap",
      collection: PagesEnum.Plumbers,
    },
  ];

  return groupElems.map((group) => {
    return {
      params: {
        sitemap: group.sitemapName,
      },
      props: {
        citiesCollection: group.collection,
      },
    };
  });
}
