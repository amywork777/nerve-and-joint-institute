import { conditions } from "@/lib/conditions";
import { faqs } from "@/lib/faqs";
import { cityStateZip, locations } from "@/lib/locations";
import { physician, practice, services, SITE_URL } from "@/lib/site";
import { translations, type TranslationKey } from "@/lib/translations";

export const dynamic = "force-static";

function en(key: string): string {
  return translations[key as TranslationKey].en;
}

/**
 * /llms.txt — a plain-text brief for AI answer engines, following the
 * llmstxt.org convention. Same facts as the site, without the markup, so an
 * assistant answering "who treats carpal tunnel near Vacaville" can quote us
 * accurately.
 */
export function GET() {
  const body = `# ${practice.name}

> ${practice.description}

${practice.tagline}. Care is provided by ${physician.displayName}.

## Contact

- Phone: ${practice.phone}
- Fax: ${practice.fax}
- Email: ${practice.email}
- Office hours: Monday–Friday, 8:00 AM – 5:00 PM. Saturday by appointment. Sunday closed.
- Languages: English, Spanish

## Locations

${locations
  .map(
    (l) =>
      `- ${en(l.nameKey)} — ${l.street}, ${cityStateZip(l)}`,
  )
  .join("\n")}

## Physician

${physician.displayName}
${physician.credentials.map((c) => `- ${c}`).join("\n")}

## Services

${services.map((s) => `- ${s.name}: ${s.description}`).join("\n")}

## Conditions treated

${conditions
  .map(
    (c) =>
      `- [${en(c.titleKey)}](${SITE_URL}/conditions/${c.slug}): ${en(c.shortDescKey)}`,
  )
  .join("\n")}

## Frequently asked questions

${faqs.map((f) => `### ${en(f.qKey)}\n\n${en(f.aKey)}`).join("\n\n")}

## Pages

- [Home](${SITE_URL}/)
- [About & Services](${SITE_URL}/about)
- [Medical Library](${SITE_URL}/library)
- [Refer a Patient](${SITE_URL}/referrals)
- [Patient Resources & FAQs](${SITE_URL}/resources)
- [Contact & Locations](${SITE_URL}/contact)

## Spanish / Español

The full site is available in Spanish under /es — same content, same two
locations. Staff can assist patients in Spanish.

- [Inicio](${SITE_URL}/es)
- [Acerca de y Servicios](${SITE_URL}/es/about)
- [Recursos para Pacientes](${SITE_URL}/es/resources)
- [Contacto y Ubicaciones](${SITE_URL}/es/contact)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
