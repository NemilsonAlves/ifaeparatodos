import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { whatsappLinks } from "@/lib/site";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.cemIdosos;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function CemIdososPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.cemIdosos;

  return (
    <>
      <PageHeader
        locale={locale}
        homeLabel={dict.nav.home}
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumb={[
          { label: dict.nav.institute, href: p("/instituto") },
          { label: t.title, href: p("/projeto-cem-idosos") },
        ]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-gold/20">
                <Image
                  src="/images/cursos/cem-idosos.jpg"
                  alt={t.title}
                  width={800}
                  height={600}
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="leading-relaxed text-ivory/80">{t.p1}</p>
              <p className="mt-4 leading-relaxed text-ivory/80">{t.p2}</p>
              <p className="mt-4 leading-relaxed text-ivory/80">{t.p3}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={whatsappLinks.institucional} external>
                  {t.ctaHelp}
                </Button>
                <Button href={p("/contato")} variant="outline">
                  {t.ctaContact}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
