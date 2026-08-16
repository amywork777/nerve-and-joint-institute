"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { languageFromPathname, localizedPath } from "./i18n";
import { translations, type TranslationKey, type Language } from "./translations";

interface LanguageContextValue {
  language: Language;
  /** The other locale, and the URL that switches to it. */
  alternate: { language: Language; href: string };
  /** Prefixes an app path with the current locale. */
  href: (path: string) => string;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Language is derived from the route (/ = English, /es = Spanish) rather than
 * held in client state. That is what makes both versions server-rendered and
 * separately indexable — a localStorage toggle is invisible to crawlers.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const language = languageFromPathname(pathname);

  const value = useMemo<LanguageContextValue>(() => {
    const other: Language = language === "en" ? "es" : "en";
    return {
      language,
      alternate: { language: other, href: localizedPath(pathname, other) },
      href: (path: string) => localizedPath(path, language),
      t: (key: TranslationKey) => translations[key][language],
    };
  }, [language, pathname]);

  // Keep <html lang> truthful for screen readers on the client. Crawlers key
  // off the server-rendered hreflang tags, which are already correct.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
