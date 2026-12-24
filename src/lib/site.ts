/**
 * Canonical site + practice facts.
 *
 * Everything here is quoted verbatim in page metadata and JSON-LD structured
 * data, so search engines and AI answer engines see exactly what patients see.
 * Keep it in sync with the practice's Google Business Profile — inconsistent
 * name/address/phone data is the most common local-SEO problem.
 */

export const SITE_URL = "https://www.nerveandjoint.com";

export const practice = {
  name: "Nerve and Joint Institute",
  tagline: "Where Expertise Meets Compassion",
  description:
    "Nerve and Joint Institute provides expert diagnosis and treatment for nerve and musculoskeletal conditions — including peripheral neuropathy, carpal tunnel syndrome, radiculopathy, arthritis, and chronic pain — at two Northern California locations in Vacaville and Lincoln.",
  phone: "(916) 741-0848",
  phoneE164: "+1-916-741-0848",
  phoneHref: "tel:+19167410848",
  fax: "800-268-8044",
  email: "info@nerveandjoint.com",
  emailHref: "mailto:info@nerveandjoint.com",
} as const;

/**
 * Social card. Declared explicitly rather than relying on Next.js file-based
 * inheritance: any route that defines its own `openGraph` block replaces the
 * parent's wholesale, which silently drops the auto-injected image.
 */
export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Nerve and Joint Institute — nerve and joint care in Vacaville and Lincoln, California",
} as const;

export const physician = {
  name: "Jianxun Zhou",
  displayName: "Jianxun Zhou, M.D., Ph.D., QME",
  honorificPrefix: "Dr.",
  jobTitle: "Physician",
  image: "/dr-zhou.png",
  credentials: [
    "M.D.",
    "Ph.D.",
    "Qualified Medical Evaluator (QME)",
    "Diplomate, American Board of Physical Medicine and Rehabilitation",
    "Diplomate, American Board of Electrodiagnostic Medicine",
  ],
} as const;

/** Weekday hours, used for display copy and openingHoursSpecification. */
export const officeHours = {
  weekdays: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ] as const,
    opens: "08:00",
    closes: "17:00",
  },
} as const;

/** Services offered, surfaced in structured data for answer engines. */
export const services = [
  {
    name: "Regenerative Medicine",
    type: "MedicalTherapy",
    description:
      "Regenerative treatments that support healing in degenerative joint and tendon conditions.",
  },
  {
    name: "Electrodiagnostic Medicine (EMG/NCS)",
    type: "MedicalTest",
    description:
      "Electromyography and nerve conduction studies to diagnose nerve compression, peripheral neuropathy, radiculopathy, and muscle disorders.",
  },
  {
    name: "BOTOX Treatment",
    type: "MedicalTherapy",
    description:
      "BOTOX injections for muscle spasticity and chronic pain conditions.",
  },
  {
    name: "Rehabilitation",
    type: "MedicalTherapy",
    description:
      "Personalized rehabilitation programs to restore strength, balance, and function.",
  },
] as const;
