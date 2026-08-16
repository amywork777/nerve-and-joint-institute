import type { Metadata } from "next";
import { languageAlternates, localizedPath } from "./i18n";
import { openGraphLocale, pageMeta } from "./page-meta";
import { ogImage } from "./site";
import type { Language } from "./translations";

/**
 * Metadata for a page that exists in both language trees.
 *
 * `path` is the locale-independent path ("/contact"); the canonical and
 * hreflang set are derived from it, so English and Spanish always point at
 * each other.
 */
export function pageMetadata(
  pageKey: keyof typeof pageMeta,
  path: string,
  language: Language,
  { absoluteTitle = false }: { absoluteTitle?: boolean } = {},
): Metadata {
  const copy = pageMeta[pageKey][language];

  return {
    title: absoluteTitle ? { absolute: copy.title } : copy.title,
    description: copy.description,
    alternates: languageAlternates(path, language),
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: localizedPath(path, language),
      locale: openGraphLocale[language],
      images: [ogImage],
    },
  };
}
