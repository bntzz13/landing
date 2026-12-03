import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { isLocale, type Locale } from "@/i18n/config";
import { getSiteDictionary } from "@/i18n/site";
import { notFound } from "next/navigation";

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getSiteDictionary(locale as Locale);
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-md bg-violet-500 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {dict.common.skipToContent}
      </a>
      <SiteHeader locale={locale} nav={dict.nav} common={dict.common} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
