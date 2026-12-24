"use client";

import LincolnReferrals from "@/components/LincolnReferrals";

import { useLanguage } from "@/lib/language-context";
import { practice } from "@/lib/site";


export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-teal-dark to-teal py-10 px-6 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-4xl md:text-5xl font-bold">{t("contact.hero.title")}</h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl">
            {t("contact.hero.subtitle")}
          </p>
        </div>
      </section>

      <LincolnReferrals maps />

      <section className="bg-white py-10 px-6">
        <div className="mx-auto max-w-4xl">
          {/* Contact Info + Hours */}
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-slate-800 font-sans mb-3">
                {t("contact.office.info")}
              </h2>
              <ul className="space-y-2 text-sm text-muted">
                <li>
                  <span className="font-medium text-slate-700">Phone:</span>{" "}
                  <a href={practice.phoneHref} className="hover:text-teal">
                    {practice.phone}
                  </a>
                </li>
                <li>
                  <span className="font-medium text-slate-700">Fax:</span>{" "}
                  {practice.fax}
                </li>
                <li>
                  <span className="font-medium text-slate-700">Email:</span>{" "}
                  <a href={practice.emailHref} className="hover:text-teal">
                    {practice.email}
                  </a>
                </li>
              </ul>
              <a
                href={practice.phoneHref}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-white hover:bg-gold/90 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                {t("contact.cta.call")} {practice.phone}
              </a>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-800 font-sans mb-3">
                {t("contact.office.hours")}
              </h2>
              <ul className="space-y-2 text-sm text-muted">
                <li className="flex justify-between">
                  <span>{t("contact.office.monFri")}</span>
                  <span className="font-medium text-slate-700">
                    8:00 AM &ndash; 5:00 PM
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>{t("contact.office.sat")}</span>
                  <span className="font-medium text-slate-700">
                    {t("contact.office.byAppt")}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>{t("contact.office.sun")}</span>
                  <span className="font-medium text-slate-700">{t("contact.office.closed")}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
