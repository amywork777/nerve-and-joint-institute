"use client";

import LincolnReferrals from "@/components/LincolnReferrals";

import Image from "next/image";
import LocaleLink from "@/components/LocaleLink";
import { useLanguage } from "@/lib/language-context";


export default function Home() {
  const { t, language } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-teal-dark via-teal to-teal/90 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 py-10 lg:grid-cols-[2.25fr_1fr] lg:py-12">
          <div>
            <p className="text-sm font-semibold text-gold uppercase tracking-wider mb-4">
              Jianxun Zhou, M.D., Ph.D., QME
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-[3.35rem] font-bold leading-tight text-balance">
              {t("home.hero.tagline")}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
              {t("home.hero.subtitle")}
            </p>
            <p className="mt-3 text-white/90">{t("home.hero.board")}</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-4">
              <LocaleLink
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-gold px-8 py-3.5 text-sm font-semibold text-teal-dark hover:bg-gold/90 transition-colors"
              >
                {t("nav.schedule")}
              </LocaleLink>
              <LocaleLink
                href="/about"
                className="inline-flex items-center justify-center rounded-md border-2 border-white/30 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                {t("home.hero.learnMore")}
              </LocaleLink>
            </div>
          </div>
          <div className="relative hidden aspect-[4/5] w-full max-w-[340px] justify-self-end overflow-hidden rounded-2xl ring-1 ring-white/20 lg:block">
            <Image src="/dr-zhou.png" alt="Dr. Jianxun Zhou" fill sizes="(min-width: 1024px) 340px, 1px" className="object-cover object-top" />
          </div>
        </div>
      </section>

      <LincolnReferrals />

      <section className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
        <h2 className="text-3xl font-bold text-teal-dark">
          {language === "es" ? "Planifique su visita" : "Plan your visit"}
        </h2>
        <div className="mt-6 grid gap-x-8 md:grid-cols-3">
          {[
            ["/resources", "Before your appointment", "Antes de su cita", "What to expect, insurance and FAQs", "Qué esperar, seguros y preguntas frecuentes"],
            ["/library", "Medical library", "Biblioteca médica", "EMG preparation and conditions we treat", "Preparación para la EMG y afecciones que tratamos"],
            ["/about#services", "Explore services", "Nuestros servicios", "EMG, rehabilitation, BOTOX and regenerative medicine", "EMG, rehabilitación, BOTOX y medicina regenerativa"],
          ].map(([url, title, titulo, text, texto]) => (
            <LocaleLink key={url} href={url} className="group border-t border-slate-200 py-5 hover:border-gold">
              <span className="flex justify-between gap-3 font-semibold text-teal group-hover:underline">
                {language === "es" ? titulo : title}<span aria-hidden="true">→</span>
              </span>
              <span className="mt-1 block text-sm leading-6 text-slate-600">{language === "es" ? texto : text}</span>
            </LocaleLink>
          ))}
        </div>
        <details className="mt-2 rounded-lg bg-teal-light/60 p-5">
          <summary className="cursor-pointer font-semibold text-teal">{t("home.testimonials.title")}</summary>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {([
              "home.testimonial.1" as const,
              "home.testimonial.2" as const,
              "home.testimonial.3" as const,
              "home.testimonial.4" as const,
              "home.testimonial.5" as const,
              "home.testimonial.6" as const,
              "home.testimonial.7" as const,
              "home.testimonial.8" as const,
              "home.testimonial.9" as const,
            ]).map((key) => (
              <div
                key={key}
                className="rounded-xl bg-white p-8 text-left shadow-sm"
              >
                <div className="text-gold text-3xl leading-none mb-3">
                  &ldquo;
                </div>
                <p className="text-sm text-muted leading-relaxed italic">
                  {t(key)}
                </p>
              </div>
            ))}
          </div>
        </details>
      </section>
    </>
  );
}
