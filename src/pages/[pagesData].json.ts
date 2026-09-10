import { categoryNameByPages } from "@/helpers/category-name";
import { PagesEnum } from "@/types";
import { statesData } from "@/website/states";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async ({ params }) => {
  const pages = await getCollection(
    params.pagesData as PagesEnum
  );

  const data = pages.map((page) => {

    const currentState = statesData.find(
          (state) =>
            state.name.toLowerCase() === page.data.state?.toLowerCase() ||
            state.abbreviation.toLowerCase() === page.data.state?.toLowerCase()
        );

    return {
      title: `${categoryNameByPages(params.pagesData as PagesEnum)} ${
        page.data.city
      }, ${currentState?.abbreviation.toUpperCase()}`,

      slug: page.data.url,
    };
  });

  return new Response(JSON.stringify({ data }));
};

export function getStaticPaths() {
  const typeOfPages = Object.values(PagesEnum).map((type) => ({
    collection: type,
  }));

  return typeOfPages.map((type) => {
    return {
      params: {
        pagesData: type.collection,
      },
    };
  });
}