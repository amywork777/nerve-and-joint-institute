import Image from "next/image";
import Link from "next/link";
import articles from "@/lib/articles.json";
import { conditions } from "@/lib/conditions";
import { translations, type TranslationKey } from "@/lib/translations";
import { localizedPath } from "@/lib/i18n";

const arrow = <span aria-hidden="true" className="shrink-0 text-teal">→</span>;
const action = "inline-flex min-h-11 items-center gap-2 font-semibold text-teal hover:underline underline-offset-4";

export default function MedicalLibrary({ es }: { es: boolean }) {
  const lang = es ? "es" : "en";
  const path = (url: string) => localizedPath(url, lang);
  const preparation = "how-to-prepare-for-an-emg";
  const ordered = [...articles];
  const index = ordered.findIndex(a => a.slug === preparation);
  if (index > 1) ordered.splice(1, 0, ...ordered.splice(index, 1));
  return (
    <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h1 className="text-4xl font-bold text-teal-dark sm:text-5xl">{es ? "Biblioteca médica" : "Medical library"}</h1>
        <Link href={path("/resources")} className={action}>{es ? "Su primera visita y seguros" : "First visit & insurance"} {arrow}</Link>
      </div>
      <div className="mt-7 grid items-start gap-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(18rem,1fr)] lg:gap-12">
        <section>
          <h2 className="mb-3 text-2xl font-bold text-teal-dark">{es ? "Guías sobre la EMG en inglés" : "EMG patient guides"}</h2>
          <ul lang="en" className="divide-y divide-slate-200 border-y border-slate-200">
            {ordered.map(a => (
              <li key={a.slug}>
                <Link href={"/library/" + a.slug} className="group flex min-h-20 items-center gap-3 py-3 text-teal sm:gap-5 sm:py-4">
                  <Image src={"/guides/" + a.slug + ".png"} width={1320} height={410} unoptimized alt=""
                    className="aspect-[2.15] w-[72px] shrink-0 rounded-md object-cover min-[375px]:w-24 sm:w-36 sm:rounded-lg" />
                  <span className="grow font-semibold leading-snug group-hover:underline underline-offset-4 sm:text-lg">{a.title}</span>
                  {arrow}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-xl bg-teal-light/60 px-5 py-6 sm:px-7">
          <h2 className="mb-3 text-2xl font-bold text-teal-dark">{es ? "Afecciones" : "Conditions"}</h2>
          <ul className="divide-y divide-slate-300/80">
            {conditions.map(c => (
              <li key={c.slug}><Link href={path("/conditions/" + c.slug)} className={action+" w-full justify-between py-3 text-sm"}>
                {translations[c.titleKey as TranslationKey][lang]} {arrow}
              </Link></li>
            ))}
          </ul>
        </section>
      </div>
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1 text-sm">
        <Link href={path("/lincoln")} className={action}>{es ? "EMG en Lincoln" : "EMG testing in Lincoln"} {arrow}</Link>
        <Link href={path("/contact#vacaville")} className={action}>{es ? "Consultorio de Vacaville" : "Vacaville office"} {arrow}</Link>
        <Link href={path("/referrals")} className={action}>{es ? "Referir a un paciente" : "Refer a patient"} {arrow}</Link>
      </div>
    </div>
  );
}
