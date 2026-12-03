import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { opsDictionaries } from "@/i18n/ops";
import { OpsClientRoot } from "@/components/ops/OpsClientRoot";

export const metadata: Metadata = {
  title: "ANTEBIC Operations · Demo",
  description: "Demo panel with fictitious data.",
  robots: { index: false, follow: false },
};

export default async function OperationsLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return (
    <OpsClientRoot locale={locale} t={opsDictionaries[locale]}>
      {children}
    </OpsClientRoot>
  );
}
