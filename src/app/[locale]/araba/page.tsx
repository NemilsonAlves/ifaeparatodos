import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.araba;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function ArabaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.araba;

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumb={[
          { label: dict.instituto.eyebrow, href: p("/instituto") },
          { label: t.title, href: p("/araba") },
        ]}
        locale={locale}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-2xl border border-gold/25">
                <Image
                  src="/images/araba.jpeg"
                  alt="Retrato do Àràbà Àkànó Fásínà Agboolà"
                  width={600}
                  height={700}
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-3">
              <Reveal>
                <p className="leading-relaxed text-ivory/80">{t.p1}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-5 leading-relaxed text-ivory/80">{t.p2}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 leading-relaxed text-ivory/80">{t.p3}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-5 leading-relaxed text-ivory/80">{t.p4}</p>
              </Reveal>
            </div>
          </div>

          {/* Família e legado */}
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-xl border border-gold/15 bg-brown-dark/40 p-8">
                <h3 className="font-display text-2xl font-semibold text-gold">
                  {t.esposaTitle}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory/75">
                  {t.esposaText}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-xl border border-gold/15 bg-brown-dark/40 p-8">
                <h3 className="font-display text-2xl font-semibold text-gold">
                  {t.filhoTitle}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory/75">
                  {t.filhoText}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Odus */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-xl border border-gold/15 bg-brown-dark/40 p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  {t.oduAkanoLabel}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ivory">
                  {t.oduAkanoTitle}
                </h3>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ivory/75">
                  {t.oduAkanoText}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-xl border border-gold/15 bg-brown-dark/40 p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  {t.oduMojisolaLabel}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ivory">
                  {t.oduMojisolaTitle}
                </h3>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ivory/75">
                  {t.oduMojisolaText}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Cinema */}
          <div className="mt-16">
            <Reveal>
              <div className="rounded-xl border border-gold/15 bg-brown-dark/40 p-8 text-center sm:p-12">
                <h3 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
                  {t.cinemaTitle}
                </h3>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ivory/75">
                  {t.cinemaText}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button href={p("/galeria")}>{dict.common.seeGallery}</Button>
                  <Button href={p("/eventos")} variant="outline">
                    {dict.common.festivals}
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
