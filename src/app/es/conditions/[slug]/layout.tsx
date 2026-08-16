import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { conditions, getConditionBySlug } from "@/lib/conditions";
import { conditionMetadata } from "@/lib/condition-meta";
import { conditionSchema } from "@/lib/structured-data";

export function generateStaticParams() {
  return conditions.map((condition) => ({ slug: condition.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return conditionMetadata(slug, "es");
}

export default async function SpanishConditionLayout({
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
      <JsonLd data={conditionSchema(condition, "es")} />
      {children}
    </>
  );
}
