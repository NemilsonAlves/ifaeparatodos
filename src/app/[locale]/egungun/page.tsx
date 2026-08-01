import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.egungun;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function EgungunPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.egungun;

  return (
    <>
      <PageHeader
        locale={locale}
        homeLabel={dict.nav.home}
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumb={[
          { label: dict.nav.tradition, href: p("/ifa") },
          { label: t.title, href: p("/egungun") },
        ]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-2xl border border-gold/25">
                <Image
                  src="/images/cartaz-egungun.jpg"
                  alt={t.title}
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
                <p className="mt-4 leading-relaxed text-ivory/80">{t.p2}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 leading-relaxed text-ivory/80">{t.p3}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={p("/eventos")}>{t.ctaFestivals}</Button>
                  <Button
                    href={siteConfig.telegram}
                    external
                    variant="outline"
                  >
                    {t.ctaAudio}
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
