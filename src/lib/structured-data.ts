/**
 * Schema.org JSON-LD builders.
 *
 * These serve two audiences at once:
 *   - Search engines, for local pack / rich results (MedicalClinic, FAQPage).
 *   - Generative answer engines, which lean on structured data to state facts
 *     about a business confidently. Everything asserted here must be true.
 */

import { conditions, type Condition } from "./conditions";
import {
  locations,
  cityStateZip,
  mapEmbedUrl,
  type Location,
} from "./locations";
import { officeHours, physician, practice, services, SITE_URL } from "./site";
import {
  translations,
  type Language,
  type TranslationKey,
} from "./translations";
import { localizedPath } from "./i18n";

/** Copy in a given locale, for machine consumers. */
function t(key: string, language: Language = "en"): string {
  return translations[key as TranslationKey][language];
}

/** Shorthand for the English default used by the site-wide graph. */
function en(key: string): string {
  return t(key);
}

const ORG_ID = `${SITE_URL}/#organization`;
const PHYSICIAN_ID = `${SITE_URL}/#physician`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function locationId(location: Location): string {
  return `${SITE_URL}/contact#${location.slug}`;
}

function postalAddress(location: Location) {
  return {
    "@type": "PostalAddress",
    streetAddress: location.street,
    addressLocality: location.city,
    addressRegion: location.region,
    postalCode: location.postalCode,
    addressCountry: "US",
  };
}

const openingHours = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [...officeHours.weekdays.days],
    opens: officeHours.weekdays.opens,
    closes: officeHours.weekdays.closes,
  },
];

const availableServices = services.map((service) => ({
  "@type": service.type,
  name: service.name,
  description: service.description,
}));

/** One MedicalClinic per physical office — what powers local map results. */
function clinicSchema(location: Location) {
  return {
    "@type": "MedicalClinic",
    "@id": locationId(location),
    name: `${practice.name} — ${location.city}`,
    parentOrganization: { "@id": ORG_ID },
    url: `${SITE_URL}/contact`,
    telephone: practice.phoneE164,
    faxNumber: practice.fax,
    email: practice.email,
    address: postalAddress(location),
    hasMap: mapEmbedUrl(location),
    openingHoursSpecification: openingHours,
    medicalSpecialty: ["Musculoskeletal", "Neurologic", "Physiotherapy"],
    availableService: availableServices,
    physician: { "@id": PHYSICIAN_ID },
    areaServed: locations.map((l) => ({
      "@type": "City",
      name: l.city,
    })),
  };
}

function physicianSchema() {
  return {
    "@type": "Physician",
    "@id": PHYSICIAN_ID,
    name: physician.displayName,
    givenName: "Jianxun",
    familyName: "Zhou",
    honorificPrefix: physician.honorificPrefix,
    jobTitle: physician.jobTitle,
    image: `${SITE_URL}${physician.image}`,
    url: `${SITE_URL}/about`,
    worksFor: { "@id": ORG_ID },
    medicalSpecialty: ["Musculoskeletal", "Neurologic", "Physiotherapy"],
    hasCredential: physician.credentials.map((credential) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: credential,
    })),
    availableService: availableServices,
    address: locations.map(postalAddress),
  };
}

function organizationSchema() {
  return {
    "@type": "MedicalOrganization",
    "@id": ORG_ID,
    name: practice.name,
    description: practice.description,
    url: SITE_URL,
    logo: `${SITE_URL}/logo-seal.svg`,
    image: `${SITE_URL}/logo-seal.svg`,
    telephone: practice.phoneE164,
    faxNumber: practice.fax,
    email: practice.email,
    address: locations.map(postalAddress),
    location: locations.map((l) => ({ "@id": locationId(l) })),
    medicalSpecialty: ["Musculoskeletal", "Neurologic", "Physiotherapy"],
    availableService: availableServices,
    knowsLanguage: ["en", "es"],
  };
}

function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: practice.name,
    url: SITE_URL,
    inLanguage: ["en", "es"],
    publisher: { "@id": ORG_ID },
  };
}

/**
 * Site-wide graph, rendered once in the root layout. Using @graph with @id
 * cross-references keeps a single entity per node instead of repeating the
 * practice on every page.
 */
export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      physicianSchema(),
      websiteSchema(),
      ...locations.map(clinicSchema),
    ],
  };
}

/** Drives the "People also ask" style FAQ rich result on /resources. */
export function faqSchema(
  faqKeys: ReadonlyArray<{ qKey: string; aKey: string }>,
  language: Language = "en",
) {
  const path = localizedPath("/resources", language);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    inLanguage: language,
    mainEntity: faqKeys.map(({ qKey, aKey }) => ({
      "@type": "Question",
      name: t(qKey, language),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(aKey, language),
      },
    })),
  };
}

/** Condition detail pages: the medical topic plus its breadcrumb trail. */
export function conditionSchema(
  condition: Condition,
  language: Language = "en",
) {
  const path = localizedPath(`/conditions/${condition.slug}`, language);
  const url = `${SITE_URL}${path}`;
  const name = t(condition.titleKey, language);
  const isEs = language === "es";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": url,
        url,
        name: `${name} | ${practice.name}`,
        description: t(condition.shortDescKey, language),
        inLanguage: language,
        isPartOf: { "@id": WEBSITE_ID },
        about: {
          "@type": "MedicalCondition",
          name,
          description: t(condition.overviewKey, language),
          possibleTreatment: {
            "@type": "MedicalTherapy",
            name: isEs ? `Tratamiento para ${name}` : `Treatment for ${name}`,
            description: t(condition.treatmentKey, language),
          },
        },
        mainContentOfPage: {
          "@type": "WebPageElement",
          text: t(condition.overviewKey, language),
        },
        reviewedBy: { "@id": PHYSICIAN_ID },
        provider: { "@id": ORG_ID },
      },
      breadcrumbSchema([
        {
          name: isEs ? "Inicio" : "Home",
          url: `${SITE_URL}${localizedPath("/", language)}`,
        },
        {
          name: t("conditions.section.title", language),
          url: `${SITE_URL}${localizedPath("/about#conditions", language)}`,
        },
        { name, url },
      ]),
    ],
  };
}

export function breadcrumbSchema(
  trail: ReadonlyArray<{ name: string; url: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Plain-text location summary reused by metadata and llms.txt. */
export function locationSummary(): string {
  return locations
    .map((l) => `${en(l.nameKey)}: ${l.street}, ${cityStateZip(l)}`)
    .join(" · ");
}

export { conditions };
