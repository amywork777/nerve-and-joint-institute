"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LocaleLink from "./LocaleLink";
import { useRef, useState } from "react";
import { useLanguage } from "@/lib/language-context";

export default function Header() {
  const { language, alternate, href } = useLanguage();
  const path = usePathname();
  const es = language === "es";
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const links = [
    ["/about", es ? "Dr. Zhou y servicios" : "Dr. Zhou & services"],
    ["/resources", es ? "Para pacientes" : "For patients"],
    ["/library", es ? "Biblioteca médica" : "Medical library"],
    ["/referrals", es ? "Referir a un paciente" : "Refer a patient"],
  ];
  const item = (url: string, label: string) => (
    <LocaleLink key={url} href={url} onClick={close}
      aria-current={path === href(url) ? "page" : undefined}
      className="flex min-h-11 items-center rounded-md px-2 xl:px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 aria-[current=page]:bg-teal-light aria-[current=page]:text-teal">
      {label}
    </LocaleLink>
  );
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={event => { if (event.key === "Escape" && open) { close(); toggle.current?.focus(); } }}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-3 py-3 sm:gap-2 sm:px-6">
        <LocaleLink href="/" onClick={close} className="mr-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-wide.svg" alt="Nerve and Joint Institute" width={128} height={57} className="w-[88px] min-[360px]:w-24 sm:w-32" />
        </LocaleLink>
        <nav className="hidden lg:flex" aria-label={es ? "Principal" : "Main"}>
          {links.map(([url,label]) => item(url,label))}
        </nav>
        <Link href={path.startsWith("/library/") ? "/es/library" : alternate.href} onClick={close} hrefLang={alternate.language}
          className="inline-flex min-h-11 items-center justify-center gap-1 rounded-md px-1 text-sm font-medium text-teal hover:bg-teal-light"
          aria-label={es ? "Switch to English" : "Cambiar a español"}>
          <span aria-hidden="true" className="text-lg">{es ? "🇺🇸" : "🇲🇽"}</span>
          {es ? "EN" : "ES"}
        </Link>
        <LocaleLink href="/contact" onClick={close} className="inline-flex min-h-11 items-center rounded-md bg-teal px-3 text-sm font-semibold text-white hover:bg-teal-dark sm:px-5">
          <span className="sm:hidden">{es ? "Citas" : "Schedule"}</span>
          <span className="hidden sm:inline">{es ? "Citas y contacto" : "Appointments & contact"}</span>
        </LocaleLink>
        <button ref={toggle} type="button" className="grid size-11 place-items-center rounded-md text-teal hover:bg-teal-light lg:hidden"
          onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={es ? "Menú" : "Menu"}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
        <nav id="mobile-nav" hidden={!open} className="w-full border-t border-slate-200 pt-2 lg:hidden" aria-label={es ? "Principal" : "Main"}>
          {links.map(([url,label]) => item(url,label))}
        </nav>
      </div>
    </header>
  );
}
