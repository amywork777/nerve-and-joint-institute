import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("home", "/", "es", {
  absoluteTitle: true,
});

export default function SpanishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
