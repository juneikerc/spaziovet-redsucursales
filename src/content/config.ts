import { OrganizationEnum, PagesEnum } from "@/types";
import { defineCollection, z } from "astro:content";

export const businessSchema = z.object({
  id: z.string(),
  name: z.string(),
  phone: z
    .union([z.number().nullable().optional(), z.string().nullable().optional()])
    .nullable()
    .optional(),
  whatsapp: z
    .union([z.number(), z.string(), z.boolean()])
    .nullable()
    .optional(),
  instagram: z.string().nullable().optional(),
  facebook: z.string().nullable().optional(),
  twitter: z.string().nullable().optional(),
  email: z.string().nullable().optional(),
  web: z.string().nullable().optional(),
  thumbnail: z.string().nullable().optional(),
  images: z.any().optional(),
  rating: z.number(),
  review_count: z.number(),
  reviews_link: z.string().nullable().optional(),
  category: z.string().nullable().optional(),
  street: z.union([z.string(), z.number()]).nullable().optional(),
  address: z.string().nullable().optional(),
  postal_code: z.union([
    z.number().nullable().optional(),
    z.string().nullable().optional(),
  ]),
  borough: z.string().nullable().optional(),
  city: z.string().nullable().optional(),
  state: z.string().nullable().optional(),
  country: z.string().nullable().optional(),
  opening_hours: z.record(z.unknown()).nullable().optional(),
  latitude: z.number().nullable().optional(),
  longitude: z.number().nullable().optional(),
  pros_cons: z.any().optional(),
  services: z.any().optional(),
});

export const pageSchema = z.object({
  main_heading: z.string(),
  title: z.string(),
  description: z.string(),
  intro: z.string(),
  url: z.string().optional(),
  borough: z.string().nullable().optional(),
  city: z.string().nullable().optional(),
  state: z.string().nullable().optional(),
  transient: z.object({
    heading: z.string(),
    paragraph: z.string(),
  }),
  faqs: z.object({
    faqs_heading: z.string(),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
  }),
  conclusion: z.object({
    heading: z.string(),
    content: z.string(),
  }),
  pricing: z
    .object({
      heading: z.string(),
      pricing_table: z.string(),
    })
    .optional(),
});

const businessCollection = defineCollection({
  type: "content",
  schema: businessSchema,
});

const pageCollection = defineCollection({
  type: "content",
  schema: pageSchema,
});

const categoryCollection = defineCollection({
  type: "content",
  schema: z.object({
    category: z.string(),
    url: z.string(),
    title: z.string(),
    main_heading: z.string(),
    description: z.string(),
    intro: z.string(),
    features: z.array(
      z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    ),
    main_cities: z.object({
      heading: z.string(),
      paragraph: z.string(),
    }),
    main_reviews: z.object({
      heading: z.string(),
      paragraph: z.string(),
    }),
    how_to_use: z.object({
      heading: z.string(),
      paragraph: z.string(),
      steps: z.array(
        z.object({
          icon: z.string(),
          title: z.string(),
          description: z.string(),
        }),
      ),
    }),
    faqs: z.object({
      faqs_heading: z.string(),
      faqs: z.array(
        z.object({
          question: z.string(),
          answer: z.string(),
        }),
      ),
    }),
    call_to_action: z.string(),
  }),
});

export const collections = {
  [OrganizationEnum.Electricians]: businessCollection,
  [OrganizationEnum.Locksmiths]: businessCollection,
  [OrganizationEnum.Plumbers]: businessCollection,
  [PagesEnum.Electricians]: pageCollection,
  [PagesEnum.Locksmiths]: pageCollection,
  [PagesEnum.Plumbers]: pageCollection,

  "category-pages": categoryCollection,
};
