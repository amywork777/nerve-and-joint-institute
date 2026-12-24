"use client";

import LocaleLink from "@/components/LocaleLink";
import { useLanguage } from "@/lib/language-context";
import { cityStateZip, directionsUrl, locations } from "@/lib/locations";
import { practice } from "@/lib/site";
import type { TranslationKey } from "@/lib/translations";

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-3">
        {/* Brand + contact */}
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-seal.svg"
            alt="Nerve and Joint Institute"
            width={140}
            height={140}
            className="mb-4 invert"
          />
          <div className="space-y-3">
            {locations.map((location) => (
              <p key={location.slug} className="text-sm leading-relaxed">
                <span className="font-semibold text-white">
                  {t(location.nameKey as TranslationKey)}
                </span>
                <br />
                {location.street}
                <br />
                {cityStateZip(location)}
                <br />
                <a
                  href={directionsUrl(location)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-light/80 underline underline-offset-2 hover:text-white transition-colors"
                >
                  {t("contact.office.directions")}
                </a>
              </p>
            ))}
          </div>
          <p className="mt-3 text-sm">
            Phone:{" "}
            <a href={practice.phoneHref} className="hover:text-white transition-colors">
              {practice.phone}
            </a>
            <br />
            Fax: {practice.fax}
            <br />
            Email:{" "}
            <a href={practice.emailHref} className="hover:text-white transition-colors">
              {practice.email}
            </a>
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            {t("footer.quickLinks")}
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <LocaleLink
                href="/about"
                className="hover:text-teal-light transition-colors"
              >
                {t("footer.aboutServices")}
              </LocaleLink>
            </li>
            <li>
              <LocaleLink
                href="/about#conditions"
                className="hover:text-teal-light transition-colors"
              >
                {t("footer.conditions")}
              </LocaleLink>
            </li>
            <li><LocaleLink href="/library">{language === "en" ? "Medical Library" : "Biblioteca médica"}</LocaleLink></li>
            <li><LocaleLink href="/referrals">{language === "en" ? "Refer a Patient" : "Referir a un paciente"}</LocaleLink></li>
            <li>
              <LocaleLink
                href="/resources"
                className="hover:text-teal-light transition-colors"
              >
                {t("footer.resources")}
              </LocaleLink>
            </li>
            <li>
              <LocaleLink
                href="/contact"
                className="hover:text-teal-light transition-colors"
              >
                {t("footer.contactUs")}
              </LocaleLink>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            {t("footer.officeHours")}
          </h4>
          <ul className="space-y-2 text-sm">
            <li>{t("footer.monFri")}</li>
            <li>{t("footer.sat")}</li>
            <li>{t("footer.sun")}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-700">
        <div className="mx-auto max-w-7xl px-6 py-6 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} {t("footer.copyright")}
        </div>
      </div>
    </footer>
  );
}
