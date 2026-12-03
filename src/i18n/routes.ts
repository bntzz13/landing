import type { Locale } from "./config";

/** Pages of the corporate website, with localized, clean URL slugs. */
export const sitePages = ["home", "solutions", "howItWorks", "demo", "contact", "privacy"] as const;
export type SitePage = (typeof sitePages)[number];

export const slugs: Record<Locale, Record<SitePage, string>> = {
  es: { home: "", solutions: "soluciones", howItWorks: "como-funciona", demo: "demostracion", contact: "contacto", privacy: "privacidad" },
  en: { home: "", solutions: "solutions", howItWorks: "how-it-works", demo: "demo", contact: "contact", privacy: "privacy" },
};

export function pageHref(locale: Locale, page: SitePage, hash?: string) {
  const slug = slugs[locale][page];
  return `/${locale}${slug ? `/${slug}` : ""}${hash ? `#${hash}` : ""}`;
}

export function pageFromSlug(locale: Locale, slug: string): SitePage | undefined {
  return (Object.entries(slugs[locale]) as [SitePage, string][]).find(([, s]) => s === slug && s !== "")?.[0];
}

export const opsBase = (locale: Locale) => `/${locale}/operations`;

/**
 * Given a pathname in one locale, return the equivalent path in another locale
 * (translating localized slugs). Used by the language switcher.
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  const current = parts[0] as Locale;
  if (!current || !(current in slugs)) return `/${target}`;
  const rest = parts.slice(1);
  if (rest.length === 0) return `/${target}`;
  if (rest[0] === "operations") return `/${target}/${rest.join("/")}`;
  const page = pageFromSlug(current, rest[0]);
  return page ? pageHref(target, page) : `/${target}`;
}
