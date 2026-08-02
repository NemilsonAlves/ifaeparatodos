import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CourseCard } from "@/components/courses/CourseCard";
import { getCourses, getCourseCategories, getEventos } from "@/lib/data/localized";
import { siteConfig } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Send, Users, Sprout } from "lucide-react";
import { getPageData, localizedPath } from "@/i18n/server";

export const metadata: Metadata = {
  title: "Instituto de Filosofia e Teologia Yorubá — Ifá é Para Todos",
  description:
    "Difusão da Religião Tradicional Yorubá. Cursos gratuitos de filosofia e teologia iorubá, festivais de Òrìṣà, Egúngún e projetos sociais. Conheça o Oluwo Ifagbaiyin.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: siteConfig.fullName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo.png`,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressBahia.street,
      addressLocality: siteConfig.addressBahia.city,
      addressRegion: siteConfig.addressBahia.state,
      addressCountry: "BR",
    },
    {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressRio.street,
      addressLocality: siteConfig.addressRio.city,
      addressRegion: siteConfig.addressRio.state,
      addressCountry: "BR",
    },
  ],
  sameAs: [
    siteConfig.facebook,
    siteConfig.instagram,
    siteConfig.telegram,
    siteConfig.youtube,
  ],
  description:
    "Instituto de Filosofia e Teologia Yorubá dedicado à difusão da Religião Tradicional Yorubá, do culto à Òrúnmílà e à Ifá, com cursos gratuitos e projetos sociais.",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale, dict } = await getPageData(params);
  const courses = getCourses(dict);
  const categories = getCourseCategories(dict);
  const eventos = getEventos(dict);
  const highlightCourses = courses.slice(0, 6);
  const p = (path: string) => localizedPath(locale, path);

  const values = [
    {
      title: dict.home.valueCoursesTitle,
      description: dict.home.valueCoursesText,
      icon: BookOpen,
    },
    {
      title: dict.home.valueTelegramTitle,
      description: dict.home.valueTelegramText,
      icon: Send,
    },
    {
      title: dict.home.valueElderlyTitle,
      description: dict.home.valueElderlyText,
      icon: Sprout,
    },
    {
      title: dict.home.valueKidsTitle,
      description: dict.home.valueKidsText,
      icon: Users,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero dict={dict} locale={locale} />

      {/* Citação institucional */}
      <section className="bg-african-texture py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              {dict.home.quoteEyebrow}
            </p>
            <blockquote className="font-display text-2xl font-medium leading-snug text-ivory sm:text-4xl">
              “{dict.home.quoteA}{" "}
              <span className="text-gradient-gold">{dict.home.quoteB}</span>”
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Nossa missão */}
      <section className="bg-brown-dark/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-gold/20">
                <Image
                  src="/images/opele.jpg"
                  alt="Opelê de Ifá"
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                {dict.home.missionEyebrow}
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
                {dict.home.missionTitle}
              </h2>
              <p className="mt-5 leading-relaxed text-ivory/75">
                {dict.home.missionP1}
              </p>
              <p className="mt-4 leading-relaxed text-ivory/75">
                {dict.home.missionP2}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={p("/instituto")}>{dict.home.oluwoSectionCta}</Button>
                <Button href={p("/cursos")} variant="outline">
                  {dict.common.accessCourses}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pilares */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.valuesEyebrow}
            title={dict.home.valuesTitle}
            description={dict.home.valuesSubtitle}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <div className="group h-full rounded-xl border border-gold/15 bg-brown-dark/40 p-6 transition-all hover:border-gold/40 hover:bg-brown-dark/70">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <value.icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ivory">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* O Oluwo */}
      <section className="bg-brown-dark/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-gold/25">
                <Image
                  src="/images/oluwo.png"
                  alt="Oluwo Ifagbaiyin Agboola"
                  width={600}
                  height={700}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs uppercase tracking-widest text-gold">
                    {dict.home.oluwoSectionRole}
                  </p>
                  <p className="font-display text-2xl font-semibold text-ivory">
                    Oluwo Ifagbaiyin Agboola
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                {dict.home.oluwoSectionEyebrow}
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
                {dict.home.oluwoSectionTitle}
              </h2>
              <p className="mt-5 leading-relaxed text-ivory/75">
                {dict.home.oluwoSectionP1}
              </p>
              <p className="mt-4 leading-relaxed text-ivory/75">
                {dict.home.oluwoSectionP2}
              </p>
              <div className="mt-8">
                <Button href={p("/oluwo")}>{dict.home.oluwoSectionCta}</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cursos */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.coursesEyebrow}
            title={dict.home.coursesTitle}
            description={dict.home.coursesDescription}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlightCourses.map((course, i) => (
              <Reveal key={course.slug} delay={i * 0.07}>
                <CourseCard
                  course={course}
                  categories={categories}
                  startLabel={dict.common.learnMore}
                  altPrefix={dict.common.freeCourses}
                />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href={p("/cursos")} size="lg">
              {dict.home.coursesCta}
            </Button>
          </div>
        </div>
      </section>

      {/* Eventos */}
      <section className="bg-brown-dark/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.eventsEyebrow}
            title={dict.home.eventsTitle}
            description={dict.home.eventsDescription}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {eventos.map((evento, i) => (
              <Reveal key={evento.id} delay={i * 0.1}>
                <Link
                  href={p("/eventos")}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-gold/15 bg-charcoal transition-all hover:border-gold/40"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={evento.image}
                      alt={evento.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold text-ivory">
                      {evento.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ivory/70">
                      {evento.description}
                    </p>
                    <span className="mt-4 text-sm font-semibold text-gold">
                      {evento.cta} →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href={p("/eventos")} variant="outline" size="lg">
              {dict.home.eventsCta}
            </Button>
          </div>
        </div>
      </section>

      {/* Projetos sociais + Telegram */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-80 overflow-hidden rounded-2xl border border-gold/20 lg:h-full">
                <Image
                  src="/images/cursos/cem-idosos.jpg"
                  alt={dict.home.socialProjectTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs uppercase tracking-widest text-gold">
                    {dict.home.socialProjectLabel}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-ivory">
                    {dict.home.socialProjectTitle}
                  </h3>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="relative h-80 overflow-hidden rounded-2xl border border-gold/20 lg:h-full">
                <Image
                  src="/images/telegram.jpeg"
                  alt={dict.home.ancestralTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs uppercase tracking-widest text-gold">
                    {dict.home.ancestralLabel}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-ivory">
                    {dict.home.ancestralTitle}
                  </h3>
                  <p className="mt-1 text-sm text-ivory/75">
                    {dict.home.ancestralText}
                  </p>
                  <a
                    href={siteConfig.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block rounded-full border border-gold/40 px-4 py-2 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-charcoal"
                  >
                    {dict.common.accessTelegram}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-african-texture border-t border-gold/10 py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              {dict.home.ctaEyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-5xl">
              {dict.home.ctaTitle}
            </h2>
            <p className="mt-4 text-ivory/70">{dict.home.ctaAuthor}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href={p("/cursos")} size="lg">
                {dict.home.ctaButton}
              </Button>
              <Button
                href={siteConfig.telegram}
                external
                variant="outline"
                size="lg"
              >
                {dict.common.accessTelegram}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
