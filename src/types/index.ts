export enum OrganizationEnum {
  Electricians = "electricians",
  Locksmiths = "locksmiths",
  Plumbers = "plumbers",
}

export enum PagesEnum {
  Electricians = "electricians-pages",
  Locksmiths = "locksmiths-pages",
  Plumbers = "plumbers-pages",
}

export type State = {
  name: string;
  abbreviation: string;
  image: string;
};
