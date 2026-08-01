import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com o Instituto de Filosofia e Teologia Yorubá Ifá é Para Todos. Agende consultas, conheça os cursos e participe dos festivais.",
};

export default function ContatoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Fale Conosco"
        description="Agende consultas, tire dúvidas sobre cursos e festivais ou conheça os projetos do Instituto."
        breadcrumb={[{ label: "Contato", href: "/contato" }]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cards de contato */}
            <Reveal>
              <a
                href={whatsappLinks.institucional}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col rounded-xl border border-gold/15 bg-brown-dark/40 p-8 transition-colors hover:border-gold/40"
              >
                <MessageCircle className="mb-4 h-8 w-8 text-gold" aria-hidden />
                <h2 className="font-display text-xl font-semibold text-ivory">
                  WhatsApp Institucional
                </h2>
                <p className="mt-2 flex-1 text-sm text-ivory/70">
                  Agenda de festivais e consultas. Atendimento direto com a
                  equipe do Instituto.
                </p>
                <span className="mt-4 text-sm font-semibold text-gold">
                  Chamar no WhatsApp →
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.08}>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex h-full flex-col rounded-xl border border-gold/15 bg-brown-dark/40 p-8 transition-colors hover:border-gold/40"
              >
                <Mail className="mb-4 h-8 w-8 text-gold" aria-hidden />
                <h2 className="font-display text-xl font-semibold text-ivory">
                  E-mail
                </h2>
                <p className="mt-2 flex-1 text-sm text-ivory/70">
                  Para assuntos administrativos e institucionais.
                </p>
                <span className="mt-4 text-sm font-semibold text-gold">
                  {siteConfig.email}
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.16}>
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex h-full flex-col rounded-xl border border-gold/15 bg-brown-dark/40 p-8 transition-colors hover:border-gold/40"
              >
                <Phone className="mb-4 h-8 w-8 text-gold" aria-hidden />
                <h2 className="font-display text-xl font-semibold text-ivory">
                  Telefone
                </h2>
                <p className="mt-2 flex-1 text-sm text-ivory/70">
                  Atendimento telefônico do Instituto.
                </p>
                <span className="mt-4 text-sm font-semibold text-gold">
                  {siteConfig.phone}
                </span>
              </a>
            </Reveal>
          </div>

          {/* Endereços */}
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-xl border border-gold/15 bg-brown-dark/40 p-8">
                <MapPin className="mb-4 h-8 w-8 text-gold" aria-hidden />
                <h2 className="font-display text-xl font-semibold text-ivory">
                  Bahia (Sede)
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                  {siteConfig.addressBahia.street}
                  <br />
                  {siteConfig.addressBahia.district},{" "}
                  {siteConfig.addressBahia.city} —{" "}
                  {siteConfig.addressBahia.state}
                </p>
                <div className="mt-5">
                  <Button href={siteConfig.mapsBahia} external variant="outline" size="sm">
                    Ver no Maps
                  </Button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex h-full flex-col rounded-xl border border-gold/15 bg-brown-dark/40 p-8">
                <MapPin className="mb-4 h-8 w-8 text-gold" aria-hidden />
                <h2 className="font-display text-xl font-semibold text-ivory">
                  Rio de Janeiro
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                  {siteConfig.addressRio.street}
                  <br />
                  {siteConfig.addressRio.district},{" "}
                  {siteConfig.addressRio.city} —{" "}
                  {siteConfig.addressRio.state}
                </p>
                <p className="mt-3 text-xs text-ivory/50">
                  Sede própria da família Ajobi Agboola, inaugurada em 2025.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
