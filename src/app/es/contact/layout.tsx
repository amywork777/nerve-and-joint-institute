import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("contact", "/contact", "es");

export default function SpanishContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
