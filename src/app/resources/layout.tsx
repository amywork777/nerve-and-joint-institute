import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata("resources", "/resources", "en");

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={faqSchema(faqs, "en")} />
      {children}
    </>
  );
}
