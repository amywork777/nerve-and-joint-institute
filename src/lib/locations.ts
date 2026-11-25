export interface Location {
  slug: string;
  nameKey: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  mapQuery: string;
}

export const locations: Location[] = [
  {
    slug: "vacaville",
    nameKey: "location.vacaville",
    street: "1001 Nut Tree Road, Suite 110",
    city: "Vacaville",
    region: "CA",
    postalCode: "95687",
    mapQuery: "1001+Nut+Tree+Rd+Suite+110,+Vacaville,+CA+95687",
  },
  {
    slug: "lincoln",
    nameKey: "location.lincoln",
    street: "841 Sterling Parkway, Suite 130",
    city: "Lincoln",
    region: "CA",
    postalCode: "95648-7324",
    mapQuery: "841+Sterling+Pkwy+Suite+130,+Lincoln,+CA+95648",
  },
];

/** "Vacaville, CA 95687" — the second line of a display address. */
export function cityStateZip(location: Location): string {
  return `${location.city}, ${location.region} ${location.postalCode}`;
}

/** "1001 Nut Tree Road, Suite 110, Vacaville, CA 95687" — one-line form. */
export function fullAddress(location: Location): string {
  return `${location.street}, ${cityStateZip(location)}`;
}

/** Embeddable Google Maps iframe source. */
export function mapEmbedUrl(location: Location): string {
  return `https://maps.google.com/maps?q=${location.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

/** Turn-by-turn directions in the visitor's default maps app. */
export function directionsUrl(location: Location): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    fullAddress(location),
  )}`;
}
