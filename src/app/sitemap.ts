import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://krishinteriors.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-12-08T13:18:35+05:30"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
