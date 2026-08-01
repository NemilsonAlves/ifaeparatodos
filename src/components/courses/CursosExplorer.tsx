"use client";

import { useMemo, useState } from "react";
import { CourseCard } from "@/components/courses/CourseCard";
import type { Course, CourseCategory } from "@/lib/data/courses";
import type { Locale } from "@/i18n/config";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function CursosExplorer({
  courses,
  categories,
  locale,
  notice,
  searchPlaceholder,
  searchLabel,
  filterLabel,
  empty,
  emptyHint,
  supportTitle,
  supportText,
  supportCta,
  allLabel,
}: {
  courses: Course[];
  categories: CourseCategory[];
  locale: Locale;
  notice: string;
  searchPlaceholder: string;
  searchLabel: string;
  filterLabel: string;
  empty: string;
  emptyHint: string;
  supportTitle: string;
  supportText: string;
  supportCta: string;
  allLabel: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("todos");

  const filtered = useMemo(() => {
    let result: Course[] = courses;
    if (category !== "todos") {
      result = result.filter((c) => c.category === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [query, category, courses]);

  return (
    <>
      <div className="mb-12 rounded-xl border border-gold/20 bg-brown-dark/40 p-6">
        <p className="text-sm leading-relaxed text-ivory/80">{notice}</p>
      </div>

      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold"
            aria-hidden
          />
          <input
            type="search"
            lang={locale}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchLabel}
            className="w-full rounded-full border border-gold/20 bg-brown-dark/40 py-3 pl-11 pr-4 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
          />
        </div>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={filterLabel}
        >
          <button
            type="button"
            onClick={() => setCategory("todos")}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              category === "todos"
                ? "bg-gold text-charcoal"
                : "border border-gold/30 text-gold hover:bg-gold/10"
            )}
          >
            {allLabel}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                category === cat.value
                  ? "bg-gold text-charcoal"
                  : "border border-gold/30 text-gold hover:bg-gold/10"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard
              key={course.slug}
              course={course}
              categories={categories}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="font-display text-2xl text-ivory">{empty}</p>
          <p className="mt-2 text-ivory/60">{emptyHint}</p>
        </div>
      )}

      <div className="mt-16 rounded-2xl border border-gold/15 bg-brown-dark/40 p-10 text-center">
        <h2 className="font-display text-2xl font-semibold text-ivory">
          {supportTitle}
        </h2>
        <p className="mt-3 text-ivory/70">{supportText}</p>
        <div className="mt-6">
          <a
            href="https://wa.me/5511942270608"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-semibold text-charcoal shadow-lg shadow-gold/20 transition-all hover:bg-ivory"
          >
            {supportCta}
          </a>
        </div>
      </div>
    </>
  );
}
