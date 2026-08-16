import type { Metadata } from "next";
import { physician } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${physician.honorificPrefix} ${physician.name} & Our Services`,
  description: `${physician.displayName} is a Diplomate of the American Board of Electrodiagnostic Medicine treating nerve and musculoskeletal conditions in Vacaville and Lincoln, CA. Services include regenerative medicine, EMG testing, BOTOX, and rehabilitation.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
