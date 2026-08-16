import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { conditions, getConditionBySlug } from "@/lib/conditions";
import { ogImage, practice } from "@/lib/site";
import { conditionSchema } from "@/lib/structured-data";
import { translations, type TranslationKey } from "@/lib/translations";

/** Prerender all seven condition pages instead of rendering on demand. */
export function generateStaticParams() {
  return conditions.map((condition) => ({ slug: condition.slug }));
}

/** Any slug outside the list is a real 404, not a soft "not found" page. */
export const dynamicParams = false;

function en(key: string): string {
  return translations[key as TranslationKey].en;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const condition = getConditionBySlug(slug);

  if (!condition) return {};

  const name = en(condition.titleKey);
  const description = en(condition.shortDescKey);

  return {
    title: `${name} — Diagnosis & Treatment`,
    description: `${description} Evaluated and treated by ${practice.name} in Vacaville and Lincoln, CA.`,
    alternates: {
      canonical: `/conditions/${condition.slug}`,
    },
    openGraph: {
      title: `${name} | ${practice.name}`,
      description,
      url: `/conditions/${condition.slug}`,
      type: "article",
      images: [ogImage],
    },
  };
}

export default async function ConditionLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const condition = getConditionBySlug(slug);

  if (!condition) notFound();

  return (
    <>
      <JsonLd data={conditionSchema(condition)} />
      {children}
    </>
  );
}
