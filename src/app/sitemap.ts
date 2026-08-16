import type { MetadataRoute } from "next";
import { conditions } from "@/lib/conditions";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/resources`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const conditionPages: MetadataRoute.Sitemap = conditions.map((condition) => ({
    url: `${SITE_URL}/conditions/${condition.slug}`,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...pages, ...conditionPages].map((page) => ({
    ...page,
    lastModified,
  }));
}
