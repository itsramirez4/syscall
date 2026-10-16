export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export const localeLabels: Record<Locale, { native: string; short: string }> = {
  es: { native: "Español", short: "ES" },
  en: { native: "English", short: "EN" },
};

/** Value for Open Graph `locale`. */
export const ogLocales: Record<Locale, string> = {
  es: "es_ES",
  en: "en_US",
};

export function isLocale(value: string | undefined | null): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
