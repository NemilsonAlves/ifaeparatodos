import Link from "next/link";
import Image from "next/image";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/icons/SocialIcons";
import { siteConfig, whatsappLinks } from "@/lib/site";
import { localizedPath, type Locale } from "@/i18n/config";
import { type Dictionary } from "@/i18n/request";

const socials = [
  {
    label: "Facebook",
    href: siteConfig.facebook,
    icon: FacebookIcon,
  },
  {
    label: "Instagram",
    href: siteConfig.instagram,
    icon: InstagramIcon,
  },
  {
    label: "Telegram",
    href: siteConfig.telegram,
    icon: Send,
  },
  {
    label: "YouTube",
    href: siteConfig.youtube,
    icon: YoutubeIcon,
  },
];

export function Footer({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const p = (path: string) => localizedPath(locale, path);

  const institucionalLinks = [
    { label: dict.nav.about, href: p("/instituto") },
    { label: dict.nav.history, href: p("/instituto/historia") },
    { label: dict.nav.oluwoName, href: p("/oluwo") },
    { label: dict.nav.araba, href: p("/araba") },
    { label: dict.nav.family, href: p("/familia") },
    { label: dict.nav.elderlyProject, href: p("/projeto-cem-idosos") },
  ];

  const tradicaoLinks = [
    { label: dict.nav.whatIsIfa, href: p("/ifa") },
    { label: dict.nav.whatIsIsese, href: p("/isese") },
    { label: dict.nav.yorubaPhilosophy, href: p("/filosofia") },
    { label: dict.nav.egungun, href: p("/egungun") },
    { label: dict.nav.orixas, href: p("/orixas") },
  ];

  const recursosLinks = [
    { label: dict.common.freeCourses, href: p("/cursos") },
    { label: dict.nav.events, href: p("/eventos") },
    { label: dict.nav.library, href: p("/biblioteca") },
    { label: dict.nav.contact, href: p("/contato") },
  ];

  return (
    <footer className="border-t border-gold/15 bg-brown-dark/60 bg-african-texture">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="space-y-6">
            <Link href={p("/")} className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Logotipo Ifá é Para Todos"
                width={52}
                height={52}
                className="h-12 w-auto"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-xl font-semibold text-gold">
                  Ifá é Para Todos
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                  {dict.footer.institutional}
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-ivory/70">
              {dict.footer.aboutText}
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-all hover:bg-gold hover:text-charcoal"
                >
                  <social.icon className="h-4.5 w-4.5" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              {dict.footer.institutional}
            </h3>
            <ul className="space-y-2.5">
              {institucionalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              {dict.nav.tradition}
            </h3>
            <ul className="space-y-2.5">
              {tradicaoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 mt-8 text-sm font-semibold uppercase tracking-widest text-gold">
              {dict.footer.resources}
            </h3>
            <ul className="space-y-2.5">
              {recursosLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gold">
              {dict.footer.contactInfo}
            </h3>
            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-3 text-sm text-ivory/70 hover:text-gold"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                {siteConfig.email}
              </a>
              <a
                href={whatsappLinks.institucional}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-ivory/70 hover:text-gold"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                {siteConfig.phone}
              </a>
              <div className="flex items-start gap-3 text-sm text-ivory/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <div className="space-y-2">
                  <p>
                    <strong className="text-ivory">{dict.footer.bahia}:</strong>
                    <br />
                    {siteConfig.addressBahia.street},{" "}
                    {siteConfig.addressBahia.district},{" "}
                    {siteConfig.addressBahia.city} —{" "}
                    {siteConfig.addressBahia.state}
                  </p>
                  <p>
                    <strong className="text-ivory">{dict.footer.rio}:</strong>
                    <br />
                    {siteConfig.addressRio.street},{" "}
                    {siteConfig.addressRio.district},{" "}
                    {siteConfig.addressRio.city} —{" "}
                    {siteConfig.addressRio.state}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-gold/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-xs text-ivory/50 sm:text-left">
              © {new Date().getFullYear()} {siteConfig.brand} —{" "}
              {siteConfig.fullName}. CNPJ {siteConfig.cnpj}.{" "}
              {dict.common.rightsReserved}
            </p>
            <div className="flex gap-6 text-xs text-ivory/50">
              <Link href={p("/termos")} className="hover:text-gold">
                {dict.termos.title}
              </Link>
              <Link href={p("/privacidade")} className="hover:text-gold">
                {dict.privacidade.title}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
