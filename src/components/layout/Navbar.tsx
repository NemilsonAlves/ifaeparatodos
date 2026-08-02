"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { whatsappLinks } from "@/lib/site";
import { localizedPath } from "@/i18n/config";
import { type Dictionary } from "@/i18n/request";
import { type Locale } from "@/i18n/config";
import { LanguageSelector } from "@/components/i18n/LanguageSelector";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const buildNavigation = (dict: Dictionary, locale: Locale): NavItem[] => {
  const p = (path: string) => localizedPath(locale, path);
  return [
    {
      label: dict.nav.institute,
      href: p("/instituto"),
      children: [
        { label: dict.nav.about, href: p("/instituto") },
        { label: dict.nav.history, href: p("/instituto/historia") },
        { label: dict.nav.family, href: p("/familia") },
        { label: dict.nav.elderlyProject, href: p("/projeto-cem-idosos") },
        { label: dict.nav.kidsInIfa, href: p("/criancas-no-ifa") },
      ],
    },
    {
      label: dict.nav.oluwo,
      href: p("/oluwo"),
      children: [
        { label: dict.nav.oluwoName, href: p("/oluwo") },
        { label: dict.nav.araba, href: p("/araba") },
        { label: dict.nav.iyanifa, href: p("/iyanifa") },
      ],
    },
    {
      label: dict.nav.tradition,
      href: p("/ifa"),
      children: [
        { label: dict.nav.whatIsIfa, href: p("/ifa") },
        { label: dict.nav.whatIsIsese, href: p("/isese") },
        { label: dict.nav.yorubaPhilosophy, href: p("/filosofia") },
        { label: dict.nav.egungun, href: p("/egungun") },
        { label: dict.nav.orixas, href: p("/orixas") },
      ],
    },
    {
      label: dict.nav.courses,
      href: p("/cursos"),
    },
    {
      label: dict.nav.events,
      href: p("/eventos"),
      children: [
        { label: dict.nav.agenda, href: p("/eventos") },
        { label: dict.nav.egungunFestival, href: p("/eventos#egungun") },
        { label: dict.nav.iseseDay, href: p("/eventos#isese") },
        { label: dict.nav.osunFestival, href: p("/eventos#osun") },
      ],
    },
    {
      label: dict.nav.library,
      href: p("/biblioteca"),
    },
    {
      label: dict.nav.contact,
      href: p("/contato"),
    },
  ];
};

export function Navbar({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const pathname = usePathname();

  const navigation = buildNavigation(dict, locale);
  const p = (path: string) => localizedPath(locale, path);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setOpen(false);
      setMega(null);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMega(null);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled
          ? "border-b border-gold/15 bg-charcoal/90 shadow-lg shadow-black/40 backdrop-blur-md"
          : "bg-gradient-to-b from-charcoal/80 to-transparent"
      )}
    >
      <nav
        className="mx-auto flex w-full max-w-[1600px] flex-row items-center justify-between gap-x-4 px-4 sm:px-6 lg:px-8"
        aria-label={dict.nav.openMenu}
      >
        {/* Logo */}
        <Link
          href={p("/")}
          className="flex shrink-0 flex-row items-center gap-3 py-4"
          aria-label={`Ifá é Para Todos — ${dict.nav.home}`}
        >
          <Image
            src="/images/logo.png"
            alt="Logotipo Ifá é Para Todos"
            width={48}
            height={48}
            className="h-11 w-auto shrink-0"
            priority
          />
          <span className="hidden flex-col leading-tight md:flex">
            <span className="whitespace-nowrap font-display text-lg font-semibold text-gold">
              Ifá é Para Todos
            </span>
            <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.22em] text-ivory/60">
              {dict.nav.institute}
            </span>
          </span>
        </Link>

        {/* Menu desktop */}
        <div className="hidden flex-row items-center gap-x-1 xl:flex">
          {navigation.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setMega(item.label)}
                onMouseLeave={() => setMega(null)}
                onFocus={() => setMega(item.label)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setMega(null);
                  }
                }}
              >
                <Link
                  href={item.href}
                  className="flex flex-row items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-ivory/85 transition-colors hover:text-gold"
                  aria-haspopup="true"
                  aria-expanded={mega === item.label}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 shrink-0 transition-transform duration-200",
                      mega === item.label && "rotate-180"
                    )}
                    aria-hidden
                  />
                </Link>
                <div
                  className={cn(
                    "absolute left-0 top-full z-50 min-w-56 pt-2 transition-[opacity,visibility] duration-200",
                    mega === item.label
                      ? "visible opacity-100"
                      : "invisible opacity-0"
                  )}
                >
                  <div className="rounded-lg border border-gold/20 bg-brown-dark/95 p-2 shadow-xl shadow-black/50 backdrop-blur-md">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block whitespace-nowrap rounded-md px-3 py-2.5 text-sm text-ivory/80 transition-colors hover:bg-gold/10 hover:text-gold"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-ivory/85 transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        {/* Ações desktop */}
        <div className="hidden shrink-0 flex-row items-center gap-x-3 xl:flex">
          <LanguageSelector
            locale={locale}
            label={dict.a11y.language}
            buttonLabel={dict.a11y.changeLanguage}
          />
          <Link
            href={whatsappLinks.institucional}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full border border-gold/40 px-4 py-2 text-sm font-medium text-gold transition-all hover:bg-gold hover:text-charcoal"
          >
            {dict.common.consultation}
          </Link>
          <Link
            href={p("/cursos")}
            className="whitespace-nowrap rounded-full bg-gold px-4 py-2 text-sm font-semibold text-charcoal shadow-md shadow-gold/20 transition-all hover:bg-ivory"
          >
            {dict.common.freeCourses}
          </Link>
        </div>

        {/* Hambúrguer */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex shrink-0 items-center justify-center rounded-md p-2 text-ivory transition-colors hover:text-gold xl:hidden"
          aria-expanded={open}
          aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        className={cn(
          "absolute inset-x-0 top-full z-40 max-h-[calc(100svh-4.5rem)] overflow-y-auto bg-charcoal/95 backdrop-blur-lg transition-all duration-300 xl:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <div className="space-y-1 px-4 py-6 sm:px-6">
          {navigation.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block whitespace-nowrap rounded-md px-3 py-3 text-base font-medium text-ivory/90 transition-colors hover:bg-gold/10 hover:text-gold"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="ml-3 border-l border-gold/20 pl-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setOpen(false)}
                      className="block whitespace-nowrap rounded-md px-3 py-2.5 text-sm text-ivory/70 transition-colors hover:text-gold"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="flex flex-col gap-2 pt-4">
            <Link
              href={p("/cursos")}
              onClick={() => setOpen(false)}
              className="rounded-full bg-gold px-4 py-3 text-center text-sm font-semibold text-charcoal"
            >
              {dict.common.freeCourses}
            </Link>
            <Link
              href={whatsappLinks.institucional}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-full border border-gold/40 px-4 py-3 text-center text-sm font-medium text-gold"
            >
              {dict.common.scheduleConsultation}
            </Link>
          </div>
          <LanguageSelector
            locale={locale}
            variant="list"
            label={dict.a11y.language}
            buttonLabel={dict.a11y.changeLanguage}
            onNavigate={() => setOpen(false)}
          />
        </div>
      </div>
    </header>
  );
}
