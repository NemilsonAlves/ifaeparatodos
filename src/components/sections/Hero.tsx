"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { whatsappLinks } from "@/lib/site";
import { localizedPath, type Locale } from "@/i18n/config";
import { type Dictionary } from "@/i18n/request";

gsap.registerPlugin(ScrollTrigger);

export function Hero({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(contentRef.current, { opacity: 1, y: 0 });
      gsap.set(imgRef.current, { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.2,
        }
      );

      gsap.to(imgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal"
      aria-label={dict.hero.titleHighlight}
    >
      <div
        ref={imgRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden
      >
        <Image
          src="/images/hero-agenda.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-transparent to-transparent" />
      </div>

      <div className="absolute inset-0 bg-african-texture opacity-40" aria-hidden />

      <div
        ref={contentRef}
        className="relative mx-auto w-full max-w-7xl px-4 pb-24 pt-40 sm:px-6 lg:px-8"
      >
        <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-sand">
          <span className="h-px w-10 bg-gold" aria-hidden />
          {dict.hero.eyebrow}
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
          {dict.hero.titleA}{" "}
          <span className="text-gradient-gold">{dict.hero.titleHighlight}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/85">
          {dict.hero.subtitle}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href={localizedPath(locale, "/instituto")} size="lg">
            {dict.hero.ctaInstitute}
          </Button>
          <Button href={localizedPath(locale, "/cursos")} size="lg" variant="outline">
            {dict.hero.ctaCourses}
          </Button>
          <Button
            href={whatsappLinks.institucional}
            size="lg"
            variant="ghost"
            external
          >
            {dict.hero.ctaConsultation}
          </Button>
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-gold"
        aria-hidden
      >
        <ChevronDown className="h-6 w-6" />
      </div>
    </section>
  );
}
