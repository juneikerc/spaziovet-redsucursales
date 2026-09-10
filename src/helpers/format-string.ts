export const firstLetterUpperCase = (string: string) => {
  // return string.charAt(0).toUpperCase() + string.slice(1);
  // };

  return string
    .replaceAll("-", " ")
    .toLowerCase()
    .replace(/\b\w/g, (l) => l.toUpperCase());
};

export const replaceSpecialCharacters = (string: string) => {
  return string.replace(/[^a-zA-Z0-9 ]/g, "");
};

export const replaceSpacesWithHyphens = (string: string) => {
  // Use a regular expression to replace all spaces with hyphens
  return string.replace(/\s+/g, "-");
};

export const normalizeInstitutionSlug = (slug: string) => {
  return slug
    .toLowerCase()
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .replace(/\s+/g, "-");
};
