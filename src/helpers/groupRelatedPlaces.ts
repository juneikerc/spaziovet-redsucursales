import { PagesEnum } from "@/types";

export const groupRelatedPlaces = (pageType: PagesEnum) => {
  switch (pageType) {
    case PagesEnum.Locksmiths:
      return [PagesEnum.Plumbers, PagesEnum.Electricians];
    case PagesEnum.Plumbers:
      return [PagesEnum.Locksmiths, PagesEnum.Electricians];
    case PagesEnum.Electricians:
      return [PagesEnum.Plumbers, PagesEnum.Locksmiths];
  }
};
