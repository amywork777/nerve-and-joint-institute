import Link from "next/link";
import { cityStateZip, locations, directionsUrl, mapEmbedUrl } from "@/lib/locations";
import { localizedPath } from "@/lib/i18n";
import { practice } from "@/lib/site";

const link = "font-semibold text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal";
export default function LincolnOffice({ es }: { es: boolean }) {
  const office = locations.find(o => o.slug === "lincoln")!;
  const path = (url: string) => localizedPath(url, es ? "es" : "en");
  const say = (en: string, spanish: string) => es ? spanish : en;
  return (
    <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-10 md:grid-cols-[1.35fr_1fr] md:gap-12 md:px-8 md:py-16">
      <div className="space-y-5 leading-7">
        <h1 className="text-balance text-4xl font-bold text-teal-dark md:text-5xl">
          {say("EMG testing in Lincoln, CA", "Estudios de EMG en Lincoln, California")}
        </h1>
        <p>{say("Dr. Jianxun Zhou performs electromyography (EMG) and nerve conduction studies at our Sterling Parkway office. When you call, ask for the next Lincoln clinic date. Our scheduling team also handles Vacaville appointments.", "El Dr. Jianxun Zhou realiza electromiografías (EMG) y estudios de conducción nerviosa en nuestro consultorio de Sterling Parkway. Al llamar, pregunte por la próxima fecha disponible en Lincoln. Nuestro equipo también programa citas en Vacaville.")}</p>
        <a className="inline-flex rounded-lg bg-teal px-5 py-3 font-semibold text-white hover:bg-teal-dark" href={practice.phoneHref}>{say("Call", "Llame al")} {practice.phone}</a>
        <p>{say("Have your referral handy so the team can confirm the requested test, insurance and any authorization requirements.", "Tenga a mano su orden médica para confirmar el estudio, el seguro y los requisitos de autorización.")}</p>
        <p><Link className={link} href={path("/library")}>{say("What to expect and how to prepare", "Guías de preparación para la EMG")}</Link> →</p>
        <h2 className="pt-3 text-2xl font-bold text-teal-dark">{say("Referring to Lincoln", "Referencias a Lincoln")}</h2>
        <p>{say("Indicate Lincoln on the order and specify the area and side to test. For work injuries, include the claim and authorization information. Call to confirm the secure destination before sending records.", "Indique Lincoln en la orden y especifique la zona y el lado que se deben evaluar. Para lesiones laborales, incluya los datos del reclamo y la autorización. Llame para confirmar el destino seguro antes de enviar expedientes.")}</p>
        <Link className={link} href={path("/referrals")}>{say("Referral instructions and Lincoln forms", "Instrucciones y guías de Lincoln")}</Link>
      </div>
      <aside className="rounded-xl bg-teal-light/60 p-5">
        <iframe title={say("Lincoln office map","Mapa del consultorio en Lincoln")} src={mapEmbedUrl(office)} className="mb-5 h-60 w-full rounded-lg" loading="lazy" referrerPolicy="no-referrer" />
        <address className="mb-3 not-italic"><strong>{practice.name}</strong><br/>{office.street}<br/>{cityStateZip(office)}</address>
        <a className={link} href={directionsUrl(office)}>{say("Get directions", "Cómo llegar")} ↗</a>
        <Link className={link+" mt-5 block border-t border-slate-300 pt-4"} href={path("/contact#vacaville")}>{say("Looking for Vacaville?", "¿Busca el consultorio de Vacaville?")}</Link>
      </aside>
    </div>
  );
}
