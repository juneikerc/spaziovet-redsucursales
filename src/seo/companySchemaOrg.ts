import type { CollectionEntry } from "astro:content";
import { isEmpty } from "@/helpers/isEmpty";
import { OrganizationEnum } from "@/types";

export const companySchemaOrg = (item: CollectionEntry<OrganizationEnum>) => {
  //  ...(item.data.web && { sameAs: item.data.web }),

  const typeSchema = (name: "electricians" | "locksmiths" | "plumbers") => {
    switch (name) {
      case OrganizationEnum.Electricians:
        return "Electrician";
      case OrganizationEnum.Locksmiths:
        return "Locksmith";
      case OrganizationEnum.Plumbers:
        return "Plumber";
      default:
        return "LocalBusiness";
    }
  };

  const data = {
    "@type": typeSchema(item.collection),
    name: item.data.name,
    ...(item.data.thumbnail && { image: item.data.thumbnail }),
    ...(item.data.phone && { telephone: item.data.phone }),

    address: {
      "@type": "PostalAddress",
      ...(item.data.street && { streetAddress: item.data.street }),
      ...(item.data.state && { addressLocality: item.data.city }),
      ...(item.data.state && { addressRegion: item.data.state }),
      ...(item.data.postal_code && { postalCode: item.data.postal_code }),
      addressCountry: item.data.country,
    },

    latitude: item.data.latitude,
    longitude: item.data.longitude,

    ...(!isEmpty(item.data.opening_hours) && {
      openingHours: [
        `Lunes: ${item.data.opening_hours?.["lunes"]}`,
        `Martes: ${item.data.opening_hours?.["martes"]}`,
        `Miércoles ${item.data.opening_hours?.["miércoles"]}`,
        `Jueves ${item.data.opening_hours?.["jueves"]}`,
        `Viernes ${item.data.opening_hours?.["viernes"]}`,
        `Sábado ${item.data.opening_hours?.["sábado"]}`,
        `Domingo ${item.data.opening_hours?.["domingo"]}`,
      ],
    }),

    ...(item.data.services &&
      item.data.services !== "" && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          ...(item.data.services && {
            itemListElement: item.data.services.services.map(
              (service: string) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: service,
                },
              }),
            ),
          }),
        },
      }),
  };

  return data;
};
