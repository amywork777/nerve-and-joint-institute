import type { Language } from "./translations";

export const DEFAULT_LANGUAGE: Language = "en";
export const LANGUAGES: readonly Language[] = ["en", "es"];

/** URL prefix for each locale. English is unprefixed so existing indexed
 *  URLs keep working; Spanish lives under /es. */
const ES_PREFIX = "/es";

/** Which locale a pathname belongs to. */
export function languageFromPathname(pathname: string): Language {
  return pathname === ES_PREFIX || pathname.startsWith(`${ES_PREFIX}/`)
    ? "es"
    : "en";
}

/** "/es/about" -> "/about". Locale-independent form of a path. */
export function stripLanguage(pathname: string): string {
  if (pathname === ES_PREFIX) return "/";
  if (pathname.startsWith(`${ES_PREFIX}/`)) {
    return pathname.slice(ES_PREFIX.length);
  }
  return pathname;
}

/** ("/about", "es") -> "/es/about". Preserves #hash fragments. */
export function localizedPath(path: string, language: Language): string {
  const [pathname, hash] = path.split("#");
  const base = stripLanguage(pathname || "/");
  if (language === "en") return hash ? `${base}#${hash}` : base;

  const prefixed = base === "/" ? ES_PREFIX : `${ES_PREFIX}${base}`;
  return hash ? `${prefixed}#${hash}` : prefixed;
}

/**
 * hreflang map for a locale-independent path, e.g. "/about".
 *
 * Google uses these annotations — not the <html lang> attribute — to decide
 * which language version to show which searcher, so every page in both trees
 * must list the full set and point back at each other.
 */
export function languageAlternates(path: string, language: Language) {
  return {
    canonical: localizedPath(path, language),
    languages: {
      "en-US": localizedPath(path, "en"),
      "es-US": localizedPath(path, "es"),
      "x-default": localizedPath(path, "en"),
    },
  };
}
