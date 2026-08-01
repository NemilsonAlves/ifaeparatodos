import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { localizedPath, type Locale } from "@/i18n/config";

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  locale,
  homeLabel = "Home",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb?: { label: string; href: string }[];
  locale?: Locale;
  homeLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brown-dark/40 bg-african-texture pt-36 pb-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ivory/60">
              <li>
                <Link
                  href={locale ? localizedPath(locale, "/") : "/"}
                  className="hover:text-gold"
                >
                  {homeLabel}
                </Link>
              </li>
              {breadcrumb.map((item) => (
                <li key={item.href} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3" aria-hidden />
                  <Link href={item.href} className="hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/75">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
