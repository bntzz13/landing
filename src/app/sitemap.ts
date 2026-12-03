import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { pageHref, sitePages } from "@/i18n/routes";
import { siteConfig } from "@/config/site";

/** Public website pages only. The demo panel is intentionally excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}${pageHref(locale, page)}`,
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : page === "privacy" ? 0.3 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l === "es" ? "es-ES" : "en", `${siteConfig.url}${pageHref(l, page)}`])) },
    })),
  );
}
