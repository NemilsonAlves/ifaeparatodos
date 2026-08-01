import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { BookOpen, Heart, Scale, Lightbulb } from "lucide-react";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.filosofia;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function FilosofiaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.filosofia;

  const icons = [Heart, Scale, BookOpen, Lightbulb];
  const pilares = t.pilares.map((pilar, i) => ({
    ...pilar,
    icon: icons[i],
  }));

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
          { label: t.title, href: p("/filosofia") },
        ]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="leading-relaxed text-ivory/80">{t.intro}</p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {pilares.map((pilar, i) => (
              <Reveal key={pilar.title} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-xl border border-gold/15 bg-brown-dark/40 p-8 transition-colors hover:border-gold/40">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <pilar.icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ivory">
                    {pilar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                    {pilar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 rounded-2xl border border-gold/15 bg-brown-dark/40 p-10 text-center sm:p-14">
              <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
                {t.ctaTitle}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-ivory/70">
                {t.ctaText}
              </p>
              <div className="mt-8">
                <Button href={p("/cursos")} size="lg">
                  {t.ctaButton}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
