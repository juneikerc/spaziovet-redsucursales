import { OrganizationEnum, PagesEnum } from "@/types";

export const categoryName = (type: OrganizationEnum) => {
  switch (type) {
    case OrganizationEnum.Plumbers:
      return "Plomeros";
    case OrganizationEnum.Locksmiths:
      return "Cerrajeros";
    case OrganizationEnum.Electricians:
      return "Electricistas";

    default:
      return "";
  }
};

export const categoryNameByPages = (type: PagesEnum) => {
  switch (type) {
    case PagesEnum.Locksmiths:
      return "Cerrajeros";
    case PagesEnum.Electricians:
      return "Electricistas";

    case PagesEnum.Plumbers:
      return "Plomeros";
    default:
      return "";
  }
};
