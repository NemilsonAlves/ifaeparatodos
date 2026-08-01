import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ChevronDown } from "lucide-react";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";
import { getFaq } from "@/lib/data/localized";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.faq;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.faq;
  const faqItems = getFaq(dict);

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumb={[{ label: t.eyebrow, href: p("/faq") }]}
        locale={locale}
      />

      <section className="py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <Reveal key={item.question} delay={i * 0.04}>
                <details className="group rounded-xl border border-gold/15 bg-brown-dark/40 transition-colors open:border-gold/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-display text-lg font-semibold text-ivory">
                    {item.question}
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-gold transition-transform group-open:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <p className="px-6 pb-6 text-sm leading-relaxed text-ivory/75">
                    {item.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 rounded-2xl border border-gold/15 bg-brown-dark/40 p-10 text-center">
              <h2 className="font-display text-2xl font-semibold text-ivory">
                {t.helpTitle}
              </h2>
              <p className="mt-3 text-ivory/70">{t.helpText}</p>
              <div className="mt-6">
                <Button href={p("/contato")}>{t.cta}</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
