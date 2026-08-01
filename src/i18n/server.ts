import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import { getDictionary, type Dictionary } from "./request";
import { localizedPath } from "./config";

export { localizedPath };

export type PageProps = {
  params: Promise<{ locale: string; slug?: string }>;
};

export const resolveLocale = async (
  params: PageProps["params"]
): Promise<Locale> => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
};

export const getPageData = async (params: PageProps["params"]) => {
  const locale = await resolveLocale(params);
  const dict = await getDictionary(locale);
  return { locale, dict };
};

export type { Dictionary, Locale };
