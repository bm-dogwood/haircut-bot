import { MetadataRoute } from "next";

const BASE_URL = "https://haircut.bot";

export default function sitemap(): MetadataRoute.Sitemap {
  const seoPages = [
    "/haircut-near-me",
    "/supercuts-prices",
    "/supercuts-locations",
    "/cheap-haircuts-near-me",
    "/walk-in-haircuts",
    "/supercuts-coupons",
    "/mens-haircut-near-me",
    "/kids-haircut-near-me",
  ];

  const now = new Date();

  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...seoPages.map((path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
