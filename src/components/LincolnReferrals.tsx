"use client";

import { useLanguage } from "@/lib/language-context";
import { locations, cityStateZip } from "@/lib/locations";
import { practice } from "@/lib/site";

export default function LincolnReferrals() {
  const es = useLanguage().language === "es";
  const office = locations.find((location) => location.slug === "lincoln");
  if (!office) return null;
  return (
    <section id="lincoln" aria-labelledby="lincoln-title" className="scroll-mt-24 bg-teal/5 px-6 py-10">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 id="lincoln-title" className="text-2xl font-bold text-teal-dark">
            {es ? "EMG y estudios de conducción nerviosa en Lincoln" : "EMG and nerve conduction studies in Lincoln"}
          </h2>
          <p className="mt-2">{office.street}, {cityStateZip(office)}</p>
          <p className="mt-2">
            {es ? "Para consultar fechas y requisitos, llame al " : "For upcoming Lincoln dates and referral requirements, call "}
            <a className="font-semibold text-teal-dark underline underline-offset-4" href={practice.phoneHref}>{practice.phone}</a>.
          </p>
        </div>
        <div className="lg:justify-self-end">
          <h3 className="font-semibold text-teal-dark">{es ? "Guías de referencia en inglés" : "Referral guides"}</h3>
          <div className="mt-3 flex flex-wrap gap-3">
            <a className="rounded-md border border-teal bg-white px-4 py-3 text-sm font-semibold text-teal-dark hover:bg-teal-dark hover:text-white" href="/lincoln/Workers-comp.pdf">{es ? "Lesiones laborales" : "Workers’ compensation"} (PDF)</a>
            <a className="rounded-md border border-teal bg-white px-4 py-3 text-sm font-semibold text-teal-dark hover:bg-teal-dark hover:text-white" href="/lincoln/Personal-injury.pdf">{es ? "Lesiones personales" : "Personal injury"} (PDF)</a>
          </div>
        </div>
      </div>
    </section>
  );
}
