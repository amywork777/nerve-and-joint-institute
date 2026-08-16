"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "@/lib/language-context";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * next/link that keeps the visitor inside their language tree — an internal
 * link to "/contact" resolves to "/es/contact" for a Spanish reader.
 */
export default function LocaleLink({ href, ...props }: Props) {
  const { href: localize } = useLanguage();
  return <Link href={localize(href)} {...props} />;
}
