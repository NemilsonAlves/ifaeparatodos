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
  const t = dict.criancas;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function CriancasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.criancas;

  const fotos = [
    { src: "/images/cursos/crianca-1.jpeg", alt: t.title },
    { src: "/images/cursos/crianca-2.jpeg", alt: t.title },
    { src: "/images/cursos/crianca-3.jpeg", alt: t.title },
    { src: "/images/cursos/crianca-4.jpeg", alt: t.title },
  ];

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
          { label: t.title, href: p("/criancas-no-ifa") },
        ]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="leading-relaxed text-ivory/80">{t.p1}</p>
              <p className="mt-4 leading-relaxed text-ivory/80">{t.p2}</p>
              <div className="mt-8">
                <Button href={p("/contato")}>{t.cta}</Button>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              {fotos.map((foto, i) => (
                <Reveal key={foto.src} delay={i * 0.08}>
                  <div className="overflow-hidden rounded-xl border border-gold/15">
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      width={300}
                      height={400}
                      className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-56"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
