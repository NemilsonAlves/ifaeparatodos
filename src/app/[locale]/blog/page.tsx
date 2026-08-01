import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { getPageData, localizedPath } from "@/i18n/server";
import { locales } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageData(params);
  const t = dict.blog;
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const postMeta = [
  {
    image: "/images/cursos/entrevista.jpg",
    href: siteConfig.youtubeOluwo,
  },
  {
    image: "/images/podcast.png",
    href: siteConfig.spotify,
  },
  {
    image: "/images/cursos/filme-rj.jpeg",
    href: "/eventos#egungun",
  },
  {
    image: "/images/filme-egungun.png",
    href: "/eventos#egungun",
  },
  {
    image: "/images/hero-agenda.jpeg",
    href: "/eventos",
  },
  {
    image: "/images/cartaz-egungun.jpg",
    href: "/eventos#egungun",
  },
];

const cardClassName =
  "group flex h-full flex-col overflow-hidden rounded-xl border border-gold/15 bg-brown-dark/40 transition-all hover:-translate-y-1 hover:border-gold/40";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const p = (path: string) => localizedPath(locale, path);
  const t = dict.blog;

  const posts = t.posts.map((post, i) => ({
    ...post,
    image: postMeta[i].image,
    href: postMeta[i].href.startsWith("http")
      ? postMeta[i].href
      : p(postMeta[i].href),
  }));

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        breadcrumb={[{ label: t.eyebrow, href: p("/blog") }]}
        locale={locale}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => {
              const inner = (
                <>
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-gold/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-charcoal">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs uppercase tracking-widest text-ivory/50">
                      {post.date}
                    </p>
                    <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-ivory transition-colors group-hover:text-gold">
                      {post.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ivory/65">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 text-sm font-semibold text-gold">
                      {t.readArticle} →
                    </span>
                  </div>
                </>
              );

              return (
                <Reveal key={post.title} delay={(i % 3) * 0.07}>
                  {post.href.startsWith("http") ? (
                    <a
                      href={post.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cardClassName}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link href={post.href} className={cardClassName}>
                      {inner}
                    </Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
