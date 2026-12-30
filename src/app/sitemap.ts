import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://partners.starlighthotels.in",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
