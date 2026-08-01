import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { Check } from "lucide-react";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.instituto;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function InstitutoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.instituto;

  const objetivos = t.objetivos;

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumb={[{ label: t.eyebrow, href: p("/instituto") }]}
        locale={locale}
      />

      {/* Missão */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-gold/20">
                <Image
                  src="/images/oluwo-iyanifa.png"
                  alt="Oluwo Ifagbaiyin e Iyanifá Ifakemi"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                {t.missionEyebrow}
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
                {t.missionTitle}
              </h2>
              <p className="mt-5 leading-relaxed text-ivory/75">
                {t.missionP1}
              </p>
              <p className="mt-4 leading-relaxed text-ivory/75">
                {t.missionP2}
              </p>
              <div className="mt-8">
                <Button href={p("/cursos")}>{dict.common.accessCourses}</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Objetivos */}
      <section className="bg-brown-dark/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.objetivosEyebrow}
            title={t.objetivosTitle}
            description={t.objetivosDescription}
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {objetivos.map((objetivo, i) => (
              <Reveal key={i} delay={(i % 2) * 0.08}>
                <div className="flex h-full items-start gap-3 rounded-lg border border-gold/10 bg-charcoal/50 p-5 transition-colors hover:border-gold/30">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Check className="h-3 w-3" aria-hidden />
                  </span>
                  <p className="text-sm leading-relaxed text-ivory/75">
                    {objetivo}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Números e citação */}
      <section className="bg-african-texture py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl border border-gold/15 bg-brown-dark/40 p-10 text-center sm:p-14">
              <h2 className="font-display text-2xl font-semibold leading-snug text-ivory sm:text-4xl">
                {t.quoteTitle}
              </h2>
              <p className="mt-4 text-ivory/70">{t.quoteText}</p>
              <div className="mt-8">
                <Button href={p("/cursos")}>{dict.common.accessCourses}</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
