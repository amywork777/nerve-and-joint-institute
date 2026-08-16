import type { Metadata } from "next";
import { getConditionBySlug } from "./conditions";
import { languageAlternates, localizedPath } from "./i18n";
import {
  conditionDescriptionSuffix,
  conditionTitleSuffix,
  openGraphLocale,
} from "./page-meta";
import { ogImage, practice } from "./site";
import { translations, type Language, type TranslationKey } from "./translations";

/** Metadata for one condition detail page in one language. */
export function conditionMetadata(slug: string, language: Language): Metadata {
  const condition = getConditionBySlug(slug);
  if (!condition) return {};

  const t = (key: string) => translations[key as TranslationKey][language];
  const name = t(condition.titleKey);
  const shortDesc = t(condition.shortDescKey);
  const path = `/conditions/${condition.slug}`;

  return {
    title: `${name} — ${conditionTitleSuffix[language]}`,
    description: `${shortDesc} ${conditionDescriptionSuffix(language)}`,
    alternates: languageAlternates(path, language),
    openGraph: {
      title: `${name} | ${practice.name}`,
      description: shortDesc,
      url: localizedPath(path, language),
      locale: openGraphLocale[language],
      type: "article",
      images: [ogImage],
    },
  };
}
