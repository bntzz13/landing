import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { pageFromSlug, slugs, sitePages } from "@/i18n/routes";
import { getSiteDictionary } from "@/i18n/site";
import { buildMetadata } from "@/lib/metadata";
import { SolutionsPage } from "@/components/site/pages/SolutionsPage";
import { HowItWorksPage } from "@/components/site/pages/HowItWorksPage";
import { DemoPage } from "@/components/site/pages/DemoPage";
import { ContactPage } from "@/components/site/pages/ContactPage";
import { PrivacyPage } from "@/components/site/pages/PrivacyPage";
import { isContactDeliveryConfigured } from "@/lib/contact-delivery";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => sitePages.filter((p) => p !== "home").map((p) => ({ locale, slug: slugs[locale][p] })));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const locale = (await params).locale as Locale;
  const page = pageFromSlug(locale, slug);
  if (!page) return {};
  return buildMetadata(locale, page);
}

export default async function SitePage({ params }: Props) {
  const { slug } = await params;
  const locale = (await params).locale as Locale;
  const page = pageFromSlug(locale, slug);
  if (!page) notFound();
  const d = getSiteDictionary(locale);
  switch (page) {
    case "solutions":
      return <SolutionsPage locale={locale} d={d} />;
    case "howItWorks":
      return <HowItWorksPage locale={locale} d={d} />;
    case "demo":
      return <DemoPage locale={locale} d={d} />;
    case "contact":
      return <ContactPage locale={locale} d={d} />;
    case "privacy":
      return <PrivacyPage d={d} formConnected={isContactDeliveryConfigured()} />;
    default:
      notFound();
  }
}
