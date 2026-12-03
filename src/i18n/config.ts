export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const localeNames: Record<Locale, string> = { es: "Español", en: "English" };
export const htmlLang: Record<Locale, string> = { es: "es-ES", en: "en" };
export const ogLocale: Record<Locale, string> = { es: "es_ES", en: "en_GB" };
