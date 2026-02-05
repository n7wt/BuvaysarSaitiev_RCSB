import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://rcsb74.ru";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/documents/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contacts/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}

