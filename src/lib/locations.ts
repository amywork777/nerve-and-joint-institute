export interface Location {
  slug: string;
  nameKey: string;
  street: string;
  cityStateZip: string;
  mapQuery: string;
}

export const locations: Location[] = [
  {
    slug: "vacaville",
    nameKey: "location.vacaville",
    street: "1001 Nut Tree Road, Suite 110",
    cityStateZip: "Vacaville, CA 95687",
    mapQuery: "1001+Nut+Tree+Rd+Suite+110,+Vacaville,+CA+95687",
  },
  {
    slug: "lincoln",
    nameKey: "location.lincoln",
    street: "841 Sterling Parkway",
    cityStateZip: "Lincoln, CA 95648-7324",
    mapQuery: "841+Sterling+Pkwy,+Lincoln,+CA+95648",
  },
];
