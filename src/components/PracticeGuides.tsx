import Link from "next/link";
import { practice } from "@/lib/site";
import { locations, cityStateZip, directionsUrl } from "@/lib/locations";
import { localizedPath } from "@/lib/i18n";

const link = "font-semibold text-teal underline underline-offset-4 decoration-teal/30 hover:decoration-teal";
const heading = "text-2xl font-bold text-teal-dark mb-4";
const card = "block rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal hover:shadow-sm focus-visible:outline-teal";

export default function PracticeGuides({ es }: { es: boolean }) {
  const lang = es ? "es" : "en";
  const say = (en: string, sp: string) => es ? sp : en;
  const path = (url: string) => localizedPath(url, lang);
  const title = say("EMG referral center", "Centro de referencias para EMG");
  const steps = [
    [say("Call scheduling", "Llame para coordinar la cita"), say("Tell us the requested study and whether Lincoln or Vacaville works best. Confirm dates, coverage, payment arrangements and any authorization requirements.", "Indique el estudio solicitado y si prefiere Lincoln o Vacaville. Confirme las fechas, la cobertura, las condiciones de pago y los requisitos de autorización.")],
    [say("Prepare the order", "Prepare la orden"), say("Include the ordering clinician’s contact information, the clinical question, the body region and side to be tested, and the patient’s contact details. For work injuries, have the claim and authorization information ready.", "Incluya los datos del profesional solicitante, el motivo del estudio, la región y el lado del cuerpo a evaluar y los datos de contacto del paciente. Para lesiones laborales, tenga a mano los datos del reclamo y la autorización.")],
    [say("Send securely and confirm receipt", "Envíe la orden de forma segura y confirme la recepción"), say("Confirm the destination with our office before faxing. Call to check that we received the order and ask if anything is missing. Please keep patient information out of ordinary email.", "Confirme el destino con nuestro equipo antes de enviar el fax. Llame para verificar que recibimos la orden y preguntar si falta algo. No incluya información del paciente en correos electrónicos ordinarios.")],
  ];
  return (
    <>
      <section className="bg-gradient-to-r from-teal-dark to-teal text-white">
        <div className="max-w-6xl mx-auto px-5 py-8 sm:px-6 sm:py-10">
          <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
          <p className="mt-4 text-lg text-white/90 max-w-3xl">
            {say("We offer EMG and nerve conduction studies in Lincoln and Vacaville. One team schedules both offices.", "Ofrecemos electromiografías y estudios de conducción nerviosa en Lincoln y Vacaville. Un solo equipo coordina las citas de ambos consultorios.")}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 font-semibold">
            <a href={practice.phoneHref} className="rounded-md bg-white px-4 py-3 text-teal-dark hover:bg-teal-light">
              {say("Call", "Llame al")} {practice.phone}
            </a>
            <span>Fax &nbsp; {practice.fax}</span>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6 sm:py-8">
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-6">
          {[...locations].sort((a,b) => a.city.localeCompare(b.city)).map(o => (
            <li key={o.slug} className="rounded-xl bg-teal-light/60 p-5">
              <div className="flex items-center justify-between gap-2">
                <Link className="font-serif text-2xl font-bold text-teal-dark hover:underline" href={path(o.slug === "lincoln" ? "/lincoln" : "/contact#vacaville")}>
                  {o.city}
                </Link>
                <a className={link+" text-sm"} href={directionsUrl(o)} aria-label={say("Directions to ","Cómo llegar a ")+o.city}>
                  {say("Directions","Cómo llegar")} ↗
                </a>
              </div>
              <address className="mt-2 not-italic text-slate-700">{o.street}<br/>{cityStateZip(o)}</address>
            </li>
          ))}
        </ul>
        <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
          <section>
            <h2 className={heading}>{say("How to refer a patient", "Cómo referir a un paciente")}</h2>
            <ol className="divide-y divide-slate-200">
              {steps.map(([label,desc],i) => (
                <li key={label} className="flex gap-4 py-4 first:pt-0">
                  <span aria-hidden="true" className="rounded-full bg-teal-light text-teal-dark size-8 shrink-0 grid place-items-center font-bold">{i+1}</span>
                  <div>
                    <strong className="text-teal-dark">{label}</strong>
                    <p className="mt-1 text-slate-600 leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <aside>
            <h2 className={heading}>{say("Guides for both offices", "Guías para ambos consultorios")}</h2>
            <div className="grid gap-3">
              {["workers-comp","personal-injury"].map((key,i) => (
                <a key={key} href={`/referrals/${key}${es ? "-es" : ""}.pdf`} className={card}>
                  <span className="block text-teal font-bold">{i===0 ? say("Workers’ compensation","Lesiones laborales") : say("Personal injury","Lesiones personales")} ↗</span>
                  <span className="mt-1 block text-sm text-slate-600">{say("PDF · 1 page","PDF · 1 página")}</span>
                </a>
              ))}
            </div>
            <Link className={link+" mt-6 block"} href={path("/library")}>{say("Patient education","Información para pacientes")} →</Link>
          </aside>
        </div>
      </div>
    </>
  );
}
