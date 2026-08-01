import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";
import { getEventos } from "@/lib/data/localized";
import { whatsappLinks } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.eventos;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function EventosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.eventos;
  const eventos = getEventos(dict);

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumb={[{ label: t.eyebrow, href: p("/eventos") }]}
        locale={locale}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.sectionEyebrow}
            title={t.sectionTitle}
            description={t.sectionDescription}
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3" id="festivais">
            {eventos.map((evento, i) => (
              <Reveal key={evento.id} delay={i * 0.1}>
                <article
                  id={evento.id}
                  className="flex h-full flex-col overflow-hidden rounded-xl border border-gold/15 bg-charcoal transition-all hover:border-gold/40"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={evento.image}
                      alt={evento.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-gold/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-charcoal">
                      {evento.period}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-2xl font-semibold text-ivory">
                      {evento.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory/70">
                      {evento.description}
                    </p>
                    <div className="mt-5">
                      <Button
                        href={whatsappLinks.institucional}
                        external
                        size="sm"
                      >
                        {evento.cta}
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 rounded-2xl border border-gold/15 bg-brown-dark/40 p-10 text-center">
              <h2 className="font-display text-2xl font-semibold text-ivory">
                {t.agendaTitle}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-ivory/70">
                {t.agendaText}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href={whatsappLinks.institucional} external size="lg">
                  {t.ctaWhatsapp}
                </Button>
                <Button href={p("/contato")} variant="outline" size="lg">
                  {t.ctaContact}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
