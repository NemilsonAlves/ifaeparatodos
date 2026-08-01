import "server-only";
import { type Locale } from "./config";

export type Dictionary = typeof import("./dictionaries/pt.json");

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  pt: () => import("./dictionaries/pt.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  es: () => import("./dictionaries/es.json").then((m) => m.default),
  yo: () => import("./dictionaries/yo.json").then((m) => m.default),
};

export const hasLocale = (value: string): value is Locale =>
  value in dictionaries;

export const getDictionary = async (locale: Locale) => dictionaries[locale]();
