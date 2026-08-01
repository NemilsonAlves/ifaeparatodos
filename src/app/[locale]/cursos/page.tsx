import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CursosExplorer } from "@/components/courses/CursosExplorer";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";
import { getCourses, getCourseCategories } from "@/lib/data/localized";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.cursos;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function CursosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.cursos;
  const courses = getCourses(dict);
  const categories = getCourseCategories(dict);

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumb={[{ label: t.eyebrow, href: p("/cursos") }]}
        locale={locale}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CursosExplorer
            courses={courses}
            categories={categories}
            locale={locale}
            notice={t.notice}
            searchPlaceholder={t.searchPlaceholder}
            searchLabel={t.searchLabel}
            filterLabel={t.filterLabel}
            empty={t.empty}
            emptyHint={t.emptyHint}
            supportTitle={t.supportTitle}
            supportText={t.supportText}
            supportCta={dict.common.studentSupport}
            allLabel={dict.common.all}
          />
        </div>
      </section>
    </>
  );
}
