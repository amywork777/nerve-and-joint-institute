import articles from "@/lib/articles.json";
import Link from "next/link";
import { practice } from "@/lib/site";
import { locations, cityStateZip, directionsUrl } from "@/lib/locations";
import { conditions } from "@/lib/conditions";
import { translations, type TranslationKey } from "@/lib/translations";
import { localizedPath } from "@/lib/i18n";

const link = "font-semibold text-teal underline underline-offset-4 decoration-teal/30 hover:decoration-teal";
const heading = "text-2xl font-bold text-teal-dark mb-4";
const button = "inline-flex items-center rounded-md bg-teal hover:bg-teal-dark text-white px-5 py-3 font-semibold";
const card = "block rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal hover:shadow-sm focus-visible:outline-teal";

export default function PracticeGuides({ es, library }: { es: boolean; library: boolean }) {
  const lang = es ? "es" : "en";
  const say = (en: string, sp: string) => es ? sp : en;
  const path = (url: string) => localizedPath(url, lang);
  const title = library ? say("Medical library", "Biblioteca médica") : say("EMG referral center", "Centro de referencias para EMG");
  const steps = [
    [say("Call scheduling", "Llame para coordinar la cita"), say("Tell us the requested study and whether Lincoln or Vacaville works best. Confirm availability, insurance and any authorization requirements.", "Indique el estudio solicitado y si prefiere Lincoln o Vacaville. Confirme la disponibilidad, la cobertura y los requisitos de autorización.")],
    [say("Prepare the order", "Prepare la orden"), say("Include the ordering clinician’s contact information, the clinical question, the body region and side to be tested, and the patient’s contact details. For work injuries, have the claim and authorization information ready.", "Incluya los datos del profesional solicitante, el motivo del estudio, la región y el lado del cuerpo a evaluar y los datos de contacto del paciente. Para lesiones laborales, tenga a mano los datos del reclamo y la autorización.")],
    [say("Send securely and confirm receipt", "Envíe la orden de forma segura y confirme la recepción"), say("Confirm the destination with our office before faxing. Call to check that we received the order and ask if anything is missing. Please keep patient information out of ordinary email.", "Confirme el destino con nuestro equipo antes de enviar el fax. Llame para verificar que recibimos la orden y preguntar si falta algo. No incluya información del paciente en correos electrónicos ordinarios.")],
  ];
  return <>
    <section className="bg-gradient-to-r from-teal-dark to-teal text-white">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <p className="text-sm font-semibold tracking-widest text-gold uppercase">Lincoln &amp; Vacaville</p>
        <h1 className="text-4xl md:text-5xl font-bold mt-3">{title}</h1>
        <p className="mt-4 text-lg text-white/90 max-w-2xl">{library ? say("Explore nerve and joint conditions, learn about EMG testing and plan your visit.", "Explore afecciones de nervios y articulaciones, conozca la EMG y prepare su visita.") : say("One scheduling team coordinates electromyography (EMG) and nerve conduction studies at both offices.", "Un solo equipo coordina las citas para electromiografía (EMG) y estudios de conducción nerviosa en ambos consultorios.")}</p>
      </div>
    </section>
    <div className="max-w-6xl mx-auto px-6 py-10 grid gap-9 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div>
        {library ? <>
          <h2 className={heading}>{say("Before your EMG", "Antes de su EMG")}</h2>
          {es && <p className="mb-2 text-sm text-slate-600">Cinco artículos en inglés revisados por el Dr. Zhou</p>}
          <ul lang="en" className="mb-6 divide-y divide-slate-200 border-y border-slate-200">
            {articles.map(a => <li key={a.slug}>
              <Link href={"/library/" + a.slug} className="flex min-h-14 items-center justify-between gap-4 py-3 font-semibold text-teal hover:underline">
                {a.title}<span aria-hidden="true">→</span>
              </Link>
            </li>)}
          </ul>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <a className={card} href={es ? "https://medlineplus.gov/spanish/pruebas-de-laboratorio/electromiografia-y-estudios-de-conduccion-nerviosa/" : "https://medlineplus.gov/lab-tests/electromyography-emg-and-nerve-conduction-studies/"}>
              <span className="text-sm text-slate-600">MedlinePlus ↗</span>
              <span className="block mt-2 font-semibold text-teal">{say("What happens during an EMG and a nerve conduction study?", "¿Qué ocurre durante una EMG y un estudio de conducción nerviosa?")}</span>
            </a>
            <Link href={path("/resources")} className={card}><span className="text-sm text-slate-600">Nerve &amp; Joint Institute</span><span className="block mt-2 font-semibold text-teal">{say("Your first visit, what to bring and common questions", "Su primera cita, qué traer y preguntas frecuentes")} →</span></Link>
          </div>
          <h2 className={heading}>{say("Browse by condition", "Consultar por afección")}</h2>
          <div className="grid gap-3">{conditions.map(c => <Link key={c.slug} className={card} href={path("/conditions/"+c.slug)}>
            <h3 className="text-lg font-semibold text-teal font-sans">{translations[c.titleKey as TranslationKey][lang]} →</h3>
            <p className="mt-1 text-slate-600">{translations[c.shortDescKey as TranslationKey][lang]}</p>
          </Link>)}</div>
        </> : <>
          <h2 className={heading}>{say("How to refer a patient", "Cómo referir a un paciente")}</h2>
          <ol className="divide-y divide-slate-200">{steps.map(([label,desc],i)=><li key={label} className="py-5 flex gap-4">
            <span className="rounded-full bg-teal-light text-teal-dark size-9 shrink-0 grid place-items-center font-bold">{i+1}</span>
            <div><h3 className="font-sans font-semibold text-lg text-teal-dark">{label}</h3><p className="mt-1 text-slate-600 leading-relaxed">{desc}</p></div>
          </li>)}</ol>
          <h2 className={heading+" mt-6"}>{say("Lincoln referral guides", "Guías para referir a Lincoln")}</h2>
          <div className="grid sm:grid-cols-2 gap-4">{["Workers-comp","Personal-injury"].map((key,i)=><a key={key} href={"/lincoln/"+key+".pdf"} className={card}>
            <span className="block text-teal font-bold">{i===0?say("Workers’ compensation","Lesiones laborales"):say("Personal injury","Lesiones personales")} ↗</span>
            <span className="block mt-2 text-sm text-slate-600">{say("PDF · 1 page","PDF en inglés · 1 página")}</span>
          </a>)}</div>
          <p className="mt-5 text-slate-600">{say("For Vacaville referrals or questions about payment arrangements, call our team before scheduling.", "Para referencias a Vacaville o preguntas sobre formas de pago, llame antes de programar la cita.")}</p>
        </>}
      </div>
      <aside className="bg-teal-light/60 p-6 rounded-xl self-start lg:row-start-1 lg:col-start-2">
        <h2 className={heading}>{say("Scheduling", "Citas")}</h2>
        <a href={practice.phoneHref} className={button}>{say("Call","Llame al")} {practice.phone}</a>
        {!library && <p className="mt-4 font-semibold">Fax &nbsp; {practice.fax}</p>}
        {[...locations].sort((a,b)=>a.city.localeCompare(b.city)).map(o=><div key={o.slug} className="border-t border-slate-300 mt-5 pt-5">
          <h3 className="text-lg font-semibold text-teal-dark">{o.city}</h3>
          <p className="my-2">{o.street}<br/>{cityStateZip(o)}</p>
          <a className={link} href={directionsUrl(o)} aria-label={say("Directions to ","Cómo llegar a ")+o.city}>{say("Directions","Cómo llegar")} ↗</a>
        </div>)}
        <Link className={link+" block border-t border-slate-300 mt-5 pt-5"} href={path(library?"/referrals":"/library")}>{library?say("Refer a patient","Referir a un paciente"):say("Patient education","Información para pacientes")} →</Link>
      </aside>
    </div>
  </>;
}
