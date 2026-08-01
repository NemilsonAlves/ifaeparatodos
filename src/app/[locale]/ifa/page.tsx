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
  const t = dict.ifa;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function IfaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.ifa;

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
          { label: t.title, href: p("/ifa") },
        ]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-2xl border border-gold/25">
                <Image
                  src="/images/opele.jpg"
                  alt="Opelê de Ifá"
                  width={600}
                  height={700}
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-3">
              <Reveal>
                <h2 className="font-display text-3xl font-semibold text-ivory">
                  {t.h2}
                </h2>
                <p className="mt-5 leading-relaxed text-ivory/80">{t.p1}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-4 leading-relaxed text-ivory/80">{t.p2}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 leading-relaxed text-ivory/80">{t.p3}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={p("/cursos")}>{t.ctaCourses}</Button>
                  <Button href={p("/filosofia")} variant="outline">
                    {t.ctaPhilosophy}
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
