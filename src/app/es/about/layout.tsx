import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("about", "/about", "es");

export default function SpanishAboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
