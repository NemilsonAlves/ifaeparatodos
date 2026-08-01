import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/ui/Timeline";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getOluwoTimeline } from "@/lib/data/localized";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.historia;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function HistoriaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.historia;

  const timeline = getOluwoTimeline(dict);

  const missaoVisaoValores = [
    {
      title: t.missao,
      description: t.missaoText,
    },
    {
      title: t.visao,
      description: t.visaoText,
    },
    {
      title: t.valores,
      description: t.valoresText,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title2}
        description={t.intro}
        breadcrumb={[
          { label: dict.instituto.eyebrow, href: p("/instituto") },
          { label: t.title, href: p("/instituto/historia") },
        ]}
        locale={locale}
      />

      {/* Fundação */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                  {t.foundationEyebrow}
                </p>
                <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
                  {t.foundationTitle}
                </h2>
                <p className="mt-5 leading-relaxed text-ivory/75">
                  {t.foundationP1}
                </p>
                <p className="mt-4 leading-relaxed text-ivory/75">
                  {t.foundationP2}
                </p>
                <div className="mt-8">
                  <Button href={p("/oluwo")}>{t.ctaOluwo}</Button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="grid gap-4">
                {missaoVisaoValores.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-gold/15 bg-brown-dark/40 p-6 transition-colors hover:border-gold/40"
                  >
                    <h3 className="font-display text-xl font-semibold text-gold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Linha do tempo */}
      <section className="bg-brown-dark/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              {t.timelineEyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
              {t.timelineTitle}
            </h2>
          </div>
          <Timeline events={timeline} />
        </div>
      </section>
    </>
  );
}
