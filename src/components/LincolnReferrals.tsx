"use client";

import LocaleLink from "./LocaleLink";
import { useLanguage } from "@/lib/language-context";
import { locations, cityStateZip, directionsUrl } from "@/lib/locations";
import { practice } from "@/lib/site";

export default function LincolnReferrals() {
  const es = useLanguage().language === "es";
  const offices = [...locations].sort((a, b) => Number(b.slug === "lincoln") - Number(a.slug === "lincoln"));
  return (
    <section aria-labelledby="offices-title" className="bg-teal-light/60 px-5 py-8 md:py-10">
      <div className="mx-auto max-w-7xl">
        <h2 id="offices-title" className="mb-5 text-2xl font-bold text-teal-dark">
          {es ? "Dos consultorios en el norte de California" : "Two Northern California offices"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {offices.map(office => (
            <article key={office.slug} id={office.slug} className="scroll-mt-28 rounded-xl border border-slate-200 bg-white p-5 lg:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-2xl font-bold text-teal">{office.city}</h3>
                <a className="text-sm font-semibold text-teal underline underline-offset-4" href={directionsUrl(office)} aria-label={(es ? "Cómo llegar a " : "Directions to ") + office.city}>{es ? "Cómo llegar" : "Directions"}</a>
              </div>
              <p className="mt-2 text-slate-700">{office.street}, {cityStateZip(office)}</p>
              <a href={practice.phoneHref} className="mt-4 inline-flex min-h-11 flex-wrap items-center gap-x-2 rounded-md bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-dark" aria-label={(es ? "Llamar para citas en " : "Call for appointments in ") + office.city + " " + practice.phone}>
                {office.slug === "lincoln" ? (es ? "Consultar fechas en Lincoln" : "Check Lincoln availability") : (es ? "Citas en Vacaville" : "Vacaville appointments")} <span>{practice.phone}</span>
              </a>
            </article>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-sm text-teal-dark">
          <LocaleLink className="font-bold underline underline-offset-4" href="/referrals">{es ? "Referir a un paciente" : "Refer a patient"} →</LocaleLink>
          <strong>{es ? "Guías para referir a Lincoln (en inglés)" : "Lincoln referral guides"}</strong>
          <a className="underline underline-offset-4 hover:text-teal" href="/lincoln/Workers-comp.pdf">{es ? "Lesiones laborales" : "Workers’ compensation"} (PDF)</a>
          <a className="underline underline-offset-4 hover:text-teal" href="/lincoln/Personal-injury.pdf">{es ? "Lesiones personales" : "Personal injury"} (PDF)</a>
        </div>
      </div>
    </section>
  );
}
