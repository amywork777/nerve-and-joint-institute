import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Patient Resources & FAQs",
  description:
    "Insurance we accept, what to expect at your first visit, and answers to common questions about EMG testing, workers' compensation, and the conditions Dr. Zhou treats.",
  alternates: {
    canonical: "/resources",
  },
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      {children}
    </>
  );
}
