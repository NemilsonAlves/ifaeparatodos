import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getOrixa, getOrixas } from "@/lib/data/localized";
import { getPageData, localizedPath } from "@/i18n/server";
import { getDictionary } from "@/i18n/request";
import { locales } from "@/i18n/config";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = true;

export async function generateStaticParams() {
  const dict = await getDictionary("pt");
  return locales.flatMap((locale) =>
    getOrixas(dict).map((o) => ({ locale, slug: o.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { dict } = await getPageData(params);
  const orixa = getOrixa(dict, slug);
  if (!orixa) return {};
  return {
    title: `${orixa.name} — ${dict.orixas.title}`,
    description: `${orixa.role}. ${orixa.description}`,
  };
}

export default async function OrixaPage({ params }: Props) {
  const { slug } = await params;
  const { locale, dict } = await getPageData(params);
  const orixa = getOrixa(dict, slug);
  if (!orixa) notFound();
  const p = (path: string) => localizedPath(locale, path);

  return (
    <>
      <PageHeader
        eyebrow={dict.orixas.title}
        title={orixa.name}
        description={orixa.role}
        breadcrumb={[{ label: dict.nav.tradition, href: p("/ifa") }, { label: dict.nav.orixas, href: p("/orixas") }, { label: orixa.name, href: p(`/orixas/${orixa.slug}`) }]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-lg leading-relaxed text-ivory/85">
              {orixa.description}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
                {dict.orixa.elementsTitle}
              </h2>
              <div className="flex flex-wrap gap-3">
                {orixa.elements.map((element) => (
                  <span
                    key={element}
                    className="rounded-full border border-gold/30 bg-gold/5 px-4 py-2 text-sm text-sand"
                  >
                    {element}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-12 rounded-2xl border border-gold/15 bg-brown-dark/40 p-8 text-center">
              <h3 className="font-display text-2xl font-semibold text-ivory">
                {dict.orixa.deepenTitle} {orixa.name}
              </h3>
              <p className="mt-3 text-ivory/70">
                {dict.orixa.deepenText}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {orixa.courseSlug ? (
                  <Button
                    href={`https://ifaeparatodos.com.br/Cursos/${orixa.courseSlug}`}
                    external
                  >
                    {dict.orixa.accessCourse}
                  </Button>
                ) : (
                  <Button href={p("/cursos")}>
                    {dict.orixa.seeAllCourses}
                  </Button>
                )}
                <Button href={p("/orixas")} variant="outline">
                  {dict.orixa.allOrixas}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
