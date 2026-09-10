import { websiteData } from "@/website/config";

export const formatBreadcrumb = (pathName: string) => {
  const arrPath = pathName.split("/").filter((item) => item);

  const breadcrumb = arrPath.map((item, i) => ({
    link: `/${arrPath.slice(0, i + 1).join("/")}/`,
    anchor: item.replaceAll("-", " "),
  }));

  breadcrumb.unshift({
    link: "/",
    anchor: websiteData.siteName,
  });

  return breadcrumb;
};
