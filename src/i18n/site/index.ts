import type { Locale } from "../config";
import es, { type SiteDictionary } from "./es";
import en from "./en";

const dictionaries: Record<Locale, SiteDictionary> = { es, en };
export function getSiteDictionary(locale: Locale): SiteDictionary {
  return dictionaries[locale];
}
export type { SiteDictionary };
