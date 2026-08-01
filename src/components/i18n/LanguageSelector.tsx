"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { locales, localeNames, type Locale } from "@/i18n/config";

const flags: Record<Locale, string> = {
  pt: "🇧🇷",
  en: "🇬🇧",
  es: "🇪🇸",
  yo: "🌍",
};

export function LanguageSelector({
  locale,
  variant = "dropdown",
  label = "Idioma",
  buttonLabel = "Mudar idioma",
  onNavigate,
}: {
  locale: Locale;
  variant?: "dropdown" | "list";
  label?: string;
  buttonLabel?: string;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== "dropdown") return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [variant]);

  const switchTo = (next: Locale) => {
    if (next === locale) return pathname;
    const rest = pathname.replace(/^\/(pt|en|es|yo)/, "");
    return `/${next}${rest === "" ? "/" : rest}`;
  };

  if (variant === "list") {
    return (
      <div>
        <p className="px-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          {label}
        </p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {locales.map((loc) => (
            <li key={loc}>
              <Link
                href={switchTo(loc)}
                onClick={onNavigate}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                  loc === locale
                    ? "border-gold bg-gold/15 text-gold"
                    : "border-gold/30 text-ivory/75 hover:border-gold/60 hover:text-gold"
                )}
              >
                <span aria-hidden>{flags[loc]}</span>
                <span className="font-medium">{localeNames[loc]}</span>
                {loc === locale && <Check className="h-4 w-4" aria-hidden />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${buttonLabel} — ${localeNames[locale]}`}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-gold/40 px-4 py-2 text-sm font-medium text-gold transition-all hover:bg-gold hover:text-charcoal"
      >
        <Languages className="h-4 w-4" aria-hidden />
        <span className="uppercase">{locale}</span>
        <ChevronDown
          className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      <div
        className={cn(
          "absolute right-0 top-full mt-2 w-44 origin-top-right overflow-hidden rounded-xl border border-gold/25 bg-brown-dark/95 shadow-2xl shadow-black/60 backdrop-blur-md transition-all duration-200",
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-1 scale-95 opacity-0"
        )}
      >
        <p className="px-4 pt-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          {label}
        </p>
        <ul className="pb-1.5">
          {locales.map((loc) => (
            <li key={loc}>
              <Link
                href={switchTo(loc)}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm text-ivory/85 transition-colors hover:bg-gold/10 hover:text-gold"
              >
                <span className="flex items-center gap-2">
                  <span aria-hidden>{flags[loc]}</span>
                  {localeNames[loc]}
                </span>
                {loc === locale && (
                  <Check className="h-4 w-4 text-gold" aria-hidden />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
