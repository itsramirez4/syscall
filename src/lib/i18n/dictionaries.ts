import type { Locale } from "@/config/locales";
import es, { type Dictionary } from "@/content/translations/es";
import en from "@/content/translations/en";

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
