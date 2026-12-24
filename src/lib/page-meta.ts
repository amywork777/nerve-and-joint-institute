import { cityStateZip, locations } from "./locations";
import { physician, practice } from "./site";
import type { Language } from "./translations";

const cities = locations.map((l) => l.city).join(" and ");
const ciudades = locations.map((l) => l.city).join(" y ");
const addresses = locations
  .map((l) => `${l.street}, ${cityStateZip(l)}`)
  .join("; ");

interface Copy {
  title: string;
  description: string;
}

/** Per-page, per-locale title and description. */
export const pageMeta: Record<string, Record<Language, Copy>> = {
  lincoln: {
    en: {title: "EMG Testing in Lincoln, CA", description: "Schedule EMG and nerve conduction studies with Dr. Jianxun Zhou at 841 Sterling Parkway, Suite 130 in Lincoln, CA. Find directions and referral instructions."},
    es: {title: "Estudios de EMG en Lincoln, California", description: "Programe una EMG o un estudio de conducción nerviosa con el Dr. Zhou en 841 Sterling Parkway, Suite 130, Lincoln. Consulte cómo llegar y enviar una orden."},
  },
  library: {
    en: {title: "Medical Library | EMG and Nerve Conditions", description: "Explore EMG testing, patient resources and guides to nerve and joint conditions in Lincoln and Vacaville."},
    es: {title: "Biblioteca médica | EMG y afecciones de los nervios", description: "Consulte información sobre la EMG, la preparación para su cita y las afecciones de nervios y articulaciones."},
  },
  referrals: {
    en: {title: "Refer a Patient | EMG in Lincoln and Vacaville", description: "Coordinate EMG and nerve conduction studies, confirm authorization requirements and download referral guides for both offices."},
    es: {title: "Referencias para EMG en Lincoln y Vacaville", description: "Coordine estudios de conducción nerviosa y EMG, confirme los requisitos de autorización y consulte las guías para ambos consultorios."},
  },
  home: {
    en: {
      title: `EMG Testing in Lincoln & Vacaville, CA | ${practice.name}`,
      description: "Dr. Jianxun Zhou offers EMG testing, nerve conduction studies and musculoskeletal care in Lincoln and Vacaville, California. Call (916) 741-0848 for appointments.",
    },
    es: {
      title: `${practice.name} | EMG y atención neuromuscular en ${ciudades}, CA`,
      description: `Nerve and Joint Institute ofrece diagnóstico experto y tratamiento para condiciones nerviosas y musculoesqueléticas — incluyendo neuropatía periférica, síndrome del túnel carpiano, radiculopatía, artritis y dolor crónico — en dos consultorios del norte de California, en ${ciudades}. Atendemos en español.`,
    },
  },
  about: {
    en: {
      title: `About ${physician.honorificPrefix} ${physician.name} & Our Services`,
      description: `${physician.displayName} is a Diplomate of the American Board of Electrodiagnostic Medicine treating nerve and musculoskeletal conditions in ${cities}, CA. Services include regenerative medicine, EMG testing, BOTOX, and rehabilitation.`,
    },
    es: {
      title: `Acerca del ${physician.honorificPrefix} ${physician.name} y Nuestros Servicios`,
      description: `El ${physician.honorificPrefix} ${physician.displayName} es Diplomado del American Board of Electrodiagnostic Medicine y trata condiciones nerviosas y musculoesqueléticas en ${ciudades}, CA. Los servicios incluyen medicina regenerativa, pruebas de EMG, BOTOX y rehabilitación.`,
    },
  },
  contact: {
    en: {
      title: `Contact & Locations in ${cities}, CA`,
      description: `Schedule a consultation with ${practice.name}. Call ${practice.phone} or visit one of our two offices: ${addresses}. Open Monday through Friday, 8:00 AM to 5:00 PM.`,
    },
    es: {
      title: `Contacto y Ubicaciones en ${ciudades}, CA`,
      description: `Agende una consulta con ${practice.name}. Llame al ${practice.phone} o visite uno de nuestros dos consultorios: ${addresses}. Abierto de lunes a viernes, de 8:00 AM a 5:00 PM.`,
    },
  },
  resources: {
    en: {
      title: "Patient Resources & FAQs",
      description:
        "Insurance we accept, what to expect at your first visit, and answers to common questions about EMG testing, workers' compensation, and the conditions Dr. Zhou treats.",
    },
    es: {
      title: "Recursos para Pacientes y Preguntas Frecuentes",
      description:
        "Seguros que aceptamos, qué esperar en su primera visita y respuestas a preguntas comunes sobre pruebas de EMG, compensación laboral y las condiciones que trata el Dr. Zhou.",
    },
  },
};

/** Suffix appended to a condition page title, per locale. */
export const conditionTitleSuffix: Record<Language, string> = {
  en: "Diagnosis & Treatment",
  es: "Diagnóstico y Tratamiento",
};

/** Sentence appended to a condition description, per locale. */
export function conditionDescriptionSuffix(language: Language): string {
  return language === "es"
    ? `Evaluado y tratado por ${practice.name} en ${ciudades}, CA.`
    : `Evaluated and treated by ${practice.name} in ${cities}, CA.`;
}

export const openGraphLocale: Record<Language, string> = {
  en: "en_US",
  es: "es_US",
};
