import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("about", "/about", "en");

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
