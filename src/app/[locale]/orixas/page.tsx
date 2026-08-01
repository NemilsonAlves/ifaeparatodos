import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { getOrixas } from "@/lib/data/localized";
import { getPageData, localizedPath } from "@/i18n/server";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Òrìṣà",
  description:
    "Conheça os Òrìṣà da Religião Tradicional Yorubá: Ọ̀rúnmìlá, Èṣù, Ògún, Obàtálá, Yemo̩já, Ọ̀ṣun, Ṣàngó, Oyá, Ajé e mais.",
};

export default async function OrixasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const orixas = getOrixas(dict);
  const p = (path: string) => localizedPath(locale, path);

  return (
    <>
      <PageHeader
        eyebrow={dict.orixas.eyebrow}
        title={dict.orixas.title}
        description={dict.orixas.description}
        breadcrumb={[{ label: dict.nav.tradition, href: p("/ifa") }, { label: dict.nav.orixas, href: p("/orixas") }]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="mx-auto max-w-3xl text-center leading-relaxed text-ivory/80">
              {dict.orixas.intro}
            </p>
          </Reveal>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {orixas.map((orixa, i) => (
              <Reveal key={orixa.slug} delay={(i % 3) * 0.06}>
                <Link
                  href={p(`/orixas/${orixa.slug}`)}
                  className="group flex h-full flex-col rounded-xl border border-gold/15 bg-brown-dark/40 p-6 transition-all hover:-translate-y-1 hover:border-gold/40"
                >
                  <p className="font-display text-2xl font-semibold text-gold">
                    {orixa.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-ivory/50">
                    {orixa.role}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory/70 line-clamp-4">
                    {orixa.description}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-gold">
                    {dict.common.know} →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
