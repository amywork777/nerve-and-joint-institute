import type { Metadata } from "next";
import { cityStateZip, locations } from "@/lib/locations";
import { ogImage, practice } from "@/lib/site";

const cities = locations.map((l) => l.city).join(" and ");
const addresses = locations
  .map((l) => `${l.street}, ${cityStateZip(l)}`)
  .join("; ");

export const metadata: Metadata = {
  title: `Contact & Locations in ${cities}, CA`,
  description: `Schedule a consultation with ${practice.name}. Call ${practice.phone} or visit one of our two offices: ${addresses}. Open Monday through Friday, 8:00 AM to 5:00 PM.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact & Locations | ${practice.name}`,
    description: `Two Northern California offices: ${addresses}. Call ${practice.phone} to schedule a consultation.`,
    url: "/contact",
    images: [ogImage],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
