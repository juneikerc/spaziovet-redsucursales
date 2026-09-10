import { OrganizationEnum } from "@/types";
import { statesData } from "@/website/states";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async ({ params }) => {
  const business = await getCollection(
    params.companiesData as OrganizationEnum
  );

  const data = business.map((item) => {

    const currentState = statesData.find(
      (state) =>
        state.name.toLowerCase() === item.data.state?.toLowerCase() ||
        state.abbreviation.toLowerCase() === item.data.state?.toLowerCase()
    );

    return {
      id: item.data.id,
      name: item.data.name,
      address: item.data.address,
      latitude: item.data.latitude,
      longitude: item.data.longitude,
      city: item.data.city,
      state: currentState?.name,
      stateAbbreviation: currentState?.abbreviation,
      rating: item.data.rating,
      whatsapp: item.data.whatsapp,
      phone: item.data.phone,
    };
  });

  return new Response(JSON.stringify({ data }));
};

export function getStaticPaths() {
  const typeOfCompanies = Object.values(OrganizationEnum).map((type) => ({
    collection: type,
  }));

  return typeOfCompanies.map((type) => {
    return {
      params: {
        companiesData: type.collection as OrganizationEnum,
      },
    };
  });
}
