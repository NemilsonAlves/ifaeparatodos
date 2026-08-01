export const locales = ["pt", "en", "es", "yo"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

export const localeNames: Record<Locale, string> = {
  pt: "Português",
  en: "English",
  es: "Español",
  yo: "Yorùbá",
};

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const localizedPath = (locale: Locale, path: string) =>
  `/${locale}${path}`;
