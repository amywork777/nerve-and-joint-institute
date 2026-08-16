import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { conditions, getConditionBySlug } from "@/lib/conditions";
import { conditionMetadata } from "@/lib/condition-meta";
import { conditionSchema } from "@/lib/structured-data";

/** Prerender all seven condition pages instead of rendering on demand. */
export function generateStaticParams() {
  return conditions.map((condition) => ({ slug: condition.slug }));
}

/** Any slug outside the list is a real 404, not a soft "not found" page. */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return conditionMetadata(slug, "en");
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
      <JsonLd data={conditionSchema(condition, "en")} />
      {children}
    </>
  );
}
