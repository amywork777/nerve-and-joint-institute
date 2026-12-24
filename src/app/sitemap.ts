import articles from "@/lib/articles.json";
import type { MetadataRoute } from "next";
import { conditions } from "@/lib/conditions";
import { localizedPath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/** Locale-independent paths, listed once per language below. */
const PATHS: Array<{ path: string; priority: number; changeFrequency: "monthly" | "yearly" }> = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
  { path: "/lincoln", priority: 0.9, changeFrequency: "monthly" },
  { path: "/library", priority: 0.9, changeFrequency: "monthly" },
  { path: "/referrals", priority: 0.9, changeFrequency: "monthly" },
  { path: "/resources", priority: 0.7, changeFrequency: "monthly" },
  ...conditions.map((condition) => ({
    path: `/conditions/${condition.slug}`,
    priority: 0.8,
    changeFrequency: "yearly" as const,
  })),
];

/** Matches how Next.js resolves canonical tags: root has no trailing slash. */
function absoluteUrl(path: string, language: "en" | "es"): string {
  const localized = localizedPath(path, language);
  return `${SITE_URL}${localized === "/" ? "" : localized}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const bilingual = PATHS.flatMap(({ path, priority, changeFrequency }) => {
    // Every entry declares both language versions, matching the hreflang
    // tags in the page head. Google wants the two to agree.
    const alternates = {
      languages: {
        "en-US": absoluteUrl(path, "en"),
        "es-US": absoluteUrl(path, "es"),
      },
    };

    return (["en", "es"] as const).map((language) => ({
      url: absoluteUrl(path, language),
      lastModified,
      changeFrequency,
      priority,
      alternates,
    }));
  });
  return [...bilingual, ...articles.map(({slug}) => ({
    url: SITE_URL + "/library/" + slug,
    lastModified: "2026-12-23",
    images: [SITE_URL + "/guides/" + slug + ".png"],
  }))];
}
