import { OrganizationEnum } from "@/types";

export const categoryLink = (type: OrganizationEnum) => {
  switch (type) {
    case OrganizationEnum.Plumbers:
      return "plomeros";
    case OrganizationEnum.Locksmiths:
      return "cerrajeros";
    case OrganizationEnum.Electricians:
      return "electricistas";

    default:
      return "";
  }
};
