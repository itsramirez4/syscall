import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/config/locales";

/** Validates the `[locale]` route param; unknown values render the 404 page. */
export function resolveLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}

export function localeStaticParams() {
  return locales.map((locale) => ({ locale }));
}
