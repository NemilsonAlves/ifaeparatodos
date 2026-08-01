import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/ui/Timeline";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { getOluwoTimeline } from "@/lib/data/localized";
import { siteConfig } from "@/lib/site";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.oluwo;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OluwoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.oluwo;

  const timeline = getOluwoTimeline(dict);
  const releaseParagrafos = t.paragraphs;

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumb={[{ label: t.eyebrow, href: p("/oluwo") }]}
        locale={locale}
      />

      {/* Biografia */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-2xl border border-gold/25">
                <Image
                  src="/images/oluwo.png"
                  alt="Retrato do Oluwo Ifagbaiyin Agboola"
                  width={600}
                  height={700}
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs uppercase tracking-widest text-gold">
                    Oluwo Ifágbaíyin Awolola Agboolà
                  </p>
                  <p className="text-sm text-ivory/80">{t.arereRole}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={siteConfig.instagramOluwo} external variant="outline" size="sm">
                  Instagram
                </Button>
                <Button href={siteConfig.spotify} external variant="outline" size="sm">
                  Spotify
                </Button>
                <Button href={siteConfig.youtubeOluwo} external variant="outline" size="sm">
                  YouTube
                </Button>
                <Button href={siteConfig.telegram} external variant="outline" size="sm">
                  Telegram
                </Button>
              </div>
            </Reveal>

            <div className="lg:col-span-3">
              <Reveal>
                <h2 className="font-display text-3xl font-semibold text-ivory">
                  {t.whoIs}
                </h2>
              </Reveal>
              <div className="mt-6 space-y-5">
                {releaseParagrafos.map((paragrafo, i) => (
                  <Reveal key={i} delay={i * 0.05}>
                    <p className="leading-relaxed text-ivory/80">{paragrafo}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atendimento presencial */}
      <section className="bg-brown-dark/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                  {t.atendimentoEyebrow}
                </p>
                <h2 className="font-display text-3xl font-semibold text-ivory">
                  {t.atendimentoTitle}
                </h2>
                <div className="mt-6 space-y-3 text-sm leading-relaxed text-ivory/75">
                  <p>
                    <strong className="text-ivory">{t.referencia}:</strong>{" "}
                    {t.referenciaValue}
                  </p>
                  <p>
                    <strong className="text-ivory">{t.onibus}:</strong>{" "}
                    {t.onibusValue}
                  </p>
                  <p>
                    <strong className="text-ivory">{t.endereco}:</strong>{" "}
                    {siteConfig.addressBahia.street},{" "}
                    {siteConfig.addressBahia.district},{" "}
                    {siteConfig.addressBahia.city} —{" "}
                    {siteConfig.addressBahia.state}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={siteConfig.mapsBahia} external>
                    {t.findMaps}
                  </Button>
                  <Button href={p("/contato")} variant="outline">
                    {t.agendarConsulta}
                  </Button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="relative overflow-hidden rounded-2xl border border-gold/20">
                <Image
                  src="/images/oluwo-iyanifa.png"
                  alt="Oluwo Ifagbaiyin e sua Iya apetebi, a Iyanifa Ifakemi"
                  width={800}
                  height={600}
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Linha do tempo */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              {t.trajetoriaEyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
              {t.trajetoriaTitle}
            </h2>
          </div>
          <Timeline events={timeline} />
        </div>
      </section>
    </>
  );
}
