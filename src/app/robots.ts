import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Explicitly open to every crawler, including AI answer engines
        // (GPTBot, ClaudeBot, PerplexityBot, Google-Extended). A practice
        // wants to be quotable when someone asks an assistant for a nerve
        // specialist near Vacaville or Lincoln.
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
