import type { Metadata } from "next";
import { locales, ogLocale, type Locale } from "@/i18n/config";
import { pageHref, type SitePage } from "@/i18n/routes";
import { getSiteDictionary } from "@/i18n/site";
import { siteConfig } from "@/config/site";

type MetaKey = Exclude<keyof ReturnType<typeof getSiteDictionary>["meta"], "siteTitle">;

/** Builds SEO metadata with canonical URL, hreflang alternates and Open Graph. */
export function buildMetadata(locale: Locale, page: SitePage): Metadata {
  const dict = getSiteDictionary(locale);
  const { title, description } = dict.meta[page as MetaKey];
  const languages = Object.fromEntries(locales.map((l) => [l === "es" ? "es-ES" : "en", pageHref(l, page)]));
  return {
    title,
    description,
    alternates: { canonical: pageHref(locale, page), languages: { ...languages, "x-default": pageHref("es", page) } },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: pageHref(locale, page),
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: dict.meta.siteTitle }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`/${locale}/opengraph-image`] },
    robots: { index: true, follow: true },
  };
}
